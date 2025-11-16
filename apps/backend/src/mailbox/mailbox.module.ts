import { Module } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { MailboxService } from './mailbox.service'
import { MailboxController } from './mailbox.controller'

@Module({
  providers:[MailboxService, PrismaService],
  controllers:[MailboxController],
  exports:[MailboxService]
})
export class MailboxModule{}
