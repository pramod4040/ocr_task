import { Logger, Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Jobs } from '../entity/jobs.entity';
import { ExtractedBill } from '../entity/extracted-bill.entity';
import { JobsRepository } from '../repository/jobs.repository';
import { ExtractedBillRepository } from '../repository/extracted-bills.repository';
import { ExtractionService } from './extraction.service';
import { QueueModule } from '../queue/queue.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Jobs, ExtractedBill]),
    forwardRef(() => QueueModule),
  ],
  providers: [JobsRepository, ExtractionService, ExtractedBillRepository, Logger],
  exports: [ExtractionService],
})
export class ExtractionModule {}
