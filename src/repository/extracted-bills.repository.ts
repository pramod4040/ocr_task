import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractedBill } from '../entity/extracted-bill.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ExtractedBillRepository {
    constructor(
        @InjectRepository(ExtractedBill)
        private readonly repo: Repository<ExtractedBill>
    ){}

  async createExtractedBill(imagePath: string, status: string, ): Promise<ExtractedBill> {
    const extBill = this.repo.create({ image: imagePath, status: status});
    return await this.repo.save(extBill);
  }

  async updateBill(id: string, data: {status: string, result: Record<string, any>}): Promise<void> {
    await this.repo.update(id, { status: data.status, result: data.result});
  }
}




