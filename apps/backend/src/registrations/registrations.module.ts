import { Module } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { RegistrationsService } from './registrations.service'
import { RegistrationsController } from './registrations.controller'
import { QueueModule } from '../queue/queue.module'

@Module({
  imports:[QueueModule],
  controllers:[RegistrationsController],
  providers:[RegistrationsService, PrismaService]
})
export class RegistrationsModule{}
