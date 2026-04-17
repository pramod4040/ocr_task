import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QueueService, EXTRACTION_QUEUE } from './queue.service';
import { QueueProcessor } from './queue.processor';
import { Jobs } from '../entity/jobs.entity';
import { ExtractedBill } from '../entity/extracted-bill.entity';
import { JobsRepository } from '../repository/jobs.repository';
import { ExtractedBillRepository } from '../repository/extracted-bills.repository';
import { OcrApiCall } from '../extraction/helpers/ocr-api-call.helper';
import { GatewayModule } from '../gateway/gateway.module';

@Module({
  imports: [
    BullModule.registerQueue({
      name: EXTRACTION_QUEUE,
    }),
    TypeOrmModule.forFeature([Jobs, ExtractedBill]),
    GatewayModule,
  ],
  providers: [QueueService, QueueProcessor, JobsRepository, OcrApiCall, ExtractedBillRepository],
  exports: [QueueService],
})
export class QueueModule {}
