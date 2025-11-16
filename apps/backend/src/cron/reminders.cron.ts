import { Injectable, Logger } from '@nestjs/common'
import { Cron } from '@nestjs/schedule'
import { PrismaService } from '../prisma.service'
import { QueueService } from '../queue/queue.service'

@Injectable()
export class RemindersCron{
  constructor(private prisma:PrismaService, private queue:QueueService){
    this.logger = new Logger(RemindersCron.name)
  }
  private logger: Logger

  @Cron('*/1 * * * *') // every minute for dev
  async handle(){
    const now = new Date()
    const next24 = new Date(now.getTime() + 24*60*60*1000)
    const comps = await this.prisma.competition.findMany({where:{startsAt:{lte: next24, gte: now}}, include:{regs:true}})
    for(const comp of comps){
      for(const reg of comp.regs){
        await this.queue.enqueueRegistrationConfirmation({ registrationId: reg.id, userId: reg.userId, competitionId: comp.id, reminder:true })
      }
    }
  }
}
