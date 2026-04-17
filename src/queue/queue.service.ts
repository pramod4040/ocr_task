import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';

export const EXTRACTION_QUEUE = 'extraction';

@Injectable()
export class QueueService {
  constructor(
    @InjectQueue(EXTRACTION_QUEUE) private readonly extractionQueue: Queue,
  ) {}

  async addExtractionJob(jobId: string): Promise<void> {
    await this.extractionQueue.add({ jobId });
  }
}
