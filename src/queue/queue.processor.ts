import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';
import { EXTRACTION_QUEUE } from './queue.service';
import { OcrApiCall } from '../extraction/helpers/ocr-api-call.helper';
import { JobsRepository } from "../repository/jobs.repository";
import { ExtractedBillRepository } from '../repository/extracted-bills.repository';
import { ExtractionGateway } from '../gateway/extraction.gateway';
import { CONSTANT } from '../commons/constant';

@Processor(EXTRACTION_QUEUE)
export class QueueProcessor {
  constructor(
    private readonly ocrApiCall: OcrApiCall,
    private readonly jobsRepository: JobsRepository,
    private readonly extraBillRepository: ExtractedBillRepository,
    private readonly gateway: ExtractionGateway,
  ) {}

  @Process()
  async handleExtractionJob(job: Job<{ jobId: string }>): Promise<void> {
    const { jobId } = job.data;

    const jobRecord = await this.jobsRepository.findJobById(jobId);

    if (!jobRecord) {
      throw new Error(`Job not found: ${jobId}`);
    }
    console.log(`Extraction job is working`);
    await this.jobsRepository.updateJob(jobId, CONSTANT.PROCESSING, null);
    let extractedBillId = jobRecord.extracted_bill_id;

    try {
      const ocrRes = await this.ocrApiCall.ocrApiCall(jobRecord.image);

      const firstItem = ocrRes.data[0];

      if (firstItem.success) {
        const items = firstItem.items.map((item: any) => ({
          name: item.text,
          quantity: item.quantity,
          unit_price: item.unit_price,
          total_price: item.price
        }));

        const summary = {
          subtotal_amount: firstItem.subtotal_amount,
          tax_amount: firstItem.tax_amount,
          service_charge: firstItem.service_charge,
          tip_amount: firstItem.tip_amount,
          discount_amount: firstItem.discount_amount,
          total_amount: firstItem.total_amount
        };

        await this.extraBillRepository.updateBill(extractedBillId, { status: CONSTANT.COMPLETED, result: {items, summary}});
        await this.jobsRepository.updateJob(jobId, CONSTANT.COMPLETED, ocrRes);

        this.gateway.emitJobCompleted(jobId, items, summary);
      } else {
        let error = firstItem?.error ?? "Unable to Extract From Image";
        throw Error(error);
      }
    } catch (error: any) {
      await this.jobsRepository.updateJob(jobId, CONSTANT.FAILED, { error: error.message });
      await this.extraBillRepository.updateBill(extractedBillId, { status: CONSTANT.FAILED, result: { error_message: "Unable to extract!"}});

      this.gateway.emitJobFailed(jobId, error.message);
      throw error;
    }
  }
}
