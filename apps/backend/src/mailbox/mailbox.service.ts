import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class MailboxService{
  constructor(private prisma:PrismaService){}
  async listForUser(userId:string){
    return this.prisma.mailbox.findMany({where:{userId}, orderBy:{sentAt:'desc'}})
  }
  async createMail(data:any){
    return this.prisma.mailbox.create({data})
  }
}
