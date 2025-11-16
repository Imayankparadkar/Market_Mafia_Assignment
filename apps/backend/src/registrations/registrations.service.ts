import { Injectable, ConflictException, BadRequestException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { QueueService } from '../queue/queue.service'

@Injectable()
export class RegistrationsService{
  constructor(private prisma:PrismaService, private queue: QueueService){}

  async register(userId:string, compId:string, idempotencyKey?:string){
    return this.prisma.$transaction(async (tx)=>{
      const comp = await tx.competition.findUnique({where:{id:compId}, include:{regs:true}})
      if(!comp) throw new BadRequestException('competition not found')
      if(new Date(comp.regDeadline) < new Date()) throw new BadRequestException('registration closed')

      const already = await tx.registration.findFirst({where:{userId, competitionId:compId}})
      if(already) throw new ConflictException('already registered')

      if(comp.regs.length >= comp.capacity) throw new BadRequestException('capacity full')

      const reg = await tx.registration.create({data:{userId, competitionId: compId, idempotencyKey}})

      // enqueue confirmation job
      await this.queue.enqueueRegistrationConfirmation({ registrationId: reg.id, userId, competitionId: compId })

      return reg
    })
  }
}
