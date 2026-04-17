import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Jobs } from "./entity/jobs.entity";
import { ExtractedBill } from './entity/extracted-bill.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'aitc',

  entities: [Jobs, ExtractedBill],
  migrations: [__dirname + '/migrations/*.ts'],
  synchronize: false
});