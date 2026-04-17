import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import type { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class ExtractionGateway {
  @WebSocketServer()
  server: Server;

  emitJobCompleted(jobId: string, items: any[], summary: any): void {
    this.server.emit('job_completed', { jobId, items, summary });
  }

  emitJobFailed(jobId: string, error: string): void {
    this.server.emit('job_failed', { jobId, error });
  }
}
