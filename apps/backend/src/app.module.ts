import { Module } from '@nestjs/common'
import { ScheduleModule } from '@nestjs/schedule'
import { PrismaService } from './prisma.service'
import { AuthModule } from './auth/auth.module'
import { UsersModule } from './users/users.module'
import { CompetitionsModule } from './competitions/competitions.module'
import { RegistrationsModule } from './registrations/registrations.module'
import { QueueModule } from './queue/queue.module'
import { MailboxModule } from './mailbox/mailbox.module'
import { RemindersCron } from './cron/reminders.cron'

@Module({
  imports:[ScheduleModule.forRoot(), AuthModule, UsersModule, CompetitionsModule, RegistrationsModule, QueueModule, MailboxModule],
  providers:[PrismaService, RemindersCron]
})
export class AppModule{}
