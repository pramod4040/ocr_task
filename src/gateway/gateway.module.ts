import { Module } from '@nestjs/common';
import { ExtractionGateway } from './extraction.gateway';

@Module({
  providers: [ExtractionGateway],
  exports: [ExtractionGateway],
})
export class GatewayModule {}
