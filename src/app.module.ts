import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExtractionModule } from './extraction/extraction.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExtractionController } from './extraction/extraction.controller';
import { Jobs } from './entity/jobs.entity';
import { ExtractedBill } from './entity/extracted-bill.entity';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bull';
import { QueueModule } from './queue/queue.module';
import { GatewayModule } from './gateway/gateway.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'aitc',
      entities: [Jobs, ExtractedBill]
    }),
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: Number(process.env.REDIS_PORT) || 6379,
      },
    }),
    ExtractionModule,
    QueueModule,
    GatewayModule,
  ],
  controllers: [AppController, ExtractionController],
  providers: [AppService],
})
export class AppModule {}
