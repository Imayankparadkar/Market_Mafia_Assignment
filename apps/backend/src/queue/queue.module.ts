import { Module, Global } from '@nestjs/common'
import { QueueService } from './queue.service'
import { PrismaService } from '../prisma.service'

@Global()
@Module({
  providers:[QueueService, PrismaService],
  exports:[QueueService]
})
export class QueueModule{}
