import { Injectable, OnModuleInit, Logger } from '@nestjs/common'
import { Queue, Worker } from 'bullmq'
import IORedis from 'ioredis'
import { PrismaService } from '../prisma.service'

@Injectable()
export class QueueService implements OnModuleInit{
  private connection
  private registrationQueue: Queue
  private readonly logger = new Logger(QueueService.name)
  constructor(private prisma:PrismaService){
    this.connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379')
    this.registrationQueue = new Queue('registration:confirmation', { connection: this.connection })
  }

  onModuleInit(){
    if(process.env.WORKER === '1'){
      const worker = new Worker('registration:confirmation', async (job)=>{
        const payload = job.data
        const reg = await this.prisma.registration.findUnique({where:{id:payload.registrationId}})
        if(!reg) throw new Error('registration missing')
        await this.prisma.mailbox.create({data:{userId: reg.userId, to: 'user@example.com', subject: payload.reminder ? 'Competition Reminder' : 'Registration Confirmed', body: payload.reminder ? `Reminder for competition ${payload.competitionId}` : `You are registered: ${reg.id}`}})
      }, { connection: this.connection, autorun: true })

      worker.on('failed', async (job, err) => {
        this.logger.error(`Job failed ${job.id} ${err.message}`)
        try{
          await this.prisma.failedJob.create({data:{queue:job.queueName, payload: job.data as any, attempts: job.attemptsMade, lastError: err.message}})
        }catch(e){
          this.logger.error('Failed to record FailedJob: ' + e.message)
        }
      })
    }
  }

  async enqueueRegistrationConfirmation(payload:any){
    await this.registrationQueue.add('confirm', payload, { attempts: 5, backoff: { type: 'exponential', delay: 1000 } })
  }
}
