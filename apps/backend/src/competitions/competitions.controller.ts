import { Controller, Post, Body, UseGuards, Req, Get, Param, HttpException, HttpStatus } from '@nestjs/common'
import { CompetitionsService } from './competitions.service'
import { AuthGuard } from '@nestjs/passport'

@Controller('competitions')
export class CompetitionsController{
  constructor(private svc:CompetitionsService){}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Req() req:any, @Body() body:any){
    if(req.user.role !== 'ORGANIZER') throw new HttpException('forbidden', HttpStatus.FORBIDDEN)
    const created = await this.svc.create({ ...body, createdBy: req.user.id })
    return { id: created.id }
  }

  @Get()
  async list(){
    return this.svc.list()
  }

  @Get(':id')
  async get(@Param('id') id:string){
    return this.svc.findById(id)
  }
}
