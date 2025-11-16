import { Controller, Get, UseGuards, Req } from '@nestjs/common'
import { MailboxService } from './mailbox.service'
import { AuthGuard } from '@nestjs/passport'

@Controller('mailbox')
export class MailboxController{
  constructor(private svc:MailboxService){}
  @UseGuards(AuthGuard('jwt'))
  @Get()
  async list(@Req() req:any){
    return this.svc.listForUser(req.user.id)
  }
}
