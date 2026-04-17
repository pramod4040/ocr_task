import { Injectable } from '@nestjs/common';
import { JobsRepository } from '../repository/jobs.repository';
import { ExtractedBillRepository } from '../repository/extracted-bills.repository';
import { QueueService } from '../queue/queue.service';
import { Logger } from '@nestjs/common';
import { CONSTANT } from '../commons/constant';

@Injectable()
export class ExtractionService {
  constructor(
    private readonly jobsRepo: JobsRepository,
    private readonly extactBill: ExtractedBillRepository,
    private readonly queueService: QueueService,
    private readonly log: Logger
  ) {}

  async handleExtraction(filePath: string): Promise<any> {
    try {
        const extractedBill = await this.extactBill.createExtractedBill(filePath, CONSTANT.PENDING);
        let extractedBillId = extractedBill.id;

        const job = await this.jobsRepo.createJobs(filePath, CONSTANT.PENDING, extractedBillId);

        this.queueService.addExtractionJob(job.id);

        return { status: 'success', jobId: job.id, message: 'Your Task Is in Queue!' };
    } catch(error: any) {
        this.log.error(error.message);
        return { status: 'error', message: "Unable to extract image!"}
    }

  }
}
