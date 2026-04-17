// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Jobs } from '../entity/jobs.entity';
// import { Repository } from 'typeorm';

// @Injectable()
// export class JobsRepository {
//     constructor(
//         @InjectRepository(Jobs)
//         private readonly repo: Repository<Jobs>
//     ){}

//   async createJobs(filePath: string, status: string): Promise<Jobs> {
//     const jobs = this.repo.create({ image: filePath, status: status });
//     return await this.repo.save(jobs);
//   }

//   async findJobById(id: string): Promise<Jobs | null> {
//     return await this.repo.findOne({ where: { id } });
//   }

//   async updateJob(id: string, status: string, result: Record<string, any> | null): Promise<void> {
//     await this.repo.update(id, { status, ...(result !== null && { result }) });
//   }
// }




