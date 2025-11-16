import { Controller, Post, UseGuards, Req, Param, Headers, HttpException, HttpStatus } from '@nestjs/common'
import { RegistrationsService } from './registrations.service'
import { AuthGuard } from '@nestjs/passport'

@Controller('competitions')
export class RegistrationsController{
  constructor(private svc:RegistrationsService){}

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/register')
  async register(@Req() req:any, @Param('id') id:string, @Headers('idempotency-key') idem?:string){
    const user = req.user
    if(user.role !== 'PARTICIPANT') throw new HttpException('forbidden', HttpStatus.FORBIDDEN)
    const reg = await this.svc.register(user.id, id, idem)
    return { registrationId: reg.id }
  }
}
