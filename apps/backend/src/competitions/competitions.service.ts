import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class CompetitionsService{
  constructor(private prisma:PrismaService){}

  async create(data:any){
    return this.prisma.competition.create({data})
  }

  async list(){
    const comps = await this.prisma.competition.findMany({include:{regs:true}})
    return comps.map(c=>({ ...c, seatsLeft: c.capacity - c.regs.length }))
  }

  async findById(id:string){
    return this.prisma.competition.findUnique({where:{id}, include:{regs:true}})
  }
}
