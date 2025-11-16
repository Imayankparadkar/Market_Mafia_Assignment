import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class UsersService{
  constructor(private prisma:PrismaService){}

  async create(data:{name:string,email:string,password:string,role:string}){
    return this.prisma.user.create({data})
  }

  async findByEmail(email:string){
    return this.prisma.user.findUnique({where:{email}})
  }

  async findById(id:string){
    return this.prisma.user.findUnique({where:{id}})
  }
}
