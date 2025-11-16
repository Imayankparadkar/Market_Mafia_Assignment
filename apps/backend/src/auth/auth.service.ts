import { Injectable } from '@nestjs/common'
import { UsersService } from '../users/users.service'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService{
  constructor(private users: UsersService, private jwt: JwtService){}

  async validateUser(email:string, pass:string){
    const user = await this.users.findByEmail(email)
    if(!user) return null
    const ok = await bcrypt.compare(pass, user.password)
    if(ok) return user
    return null
  }

  async login(user:any){
    const payload = {sub:user.id, email:user.email, role:user.role}
    return { token: this.jwt.sign(payload), user: { id: user.id, name: user.name, email: user.email, role: user.role } }
  }

  async signup(data:any){
    const hashed = await bcrypt.hash(data.password, 10)
    const created = await this.users.create({name:data.name,email:data.email,password:hashed,role:data.role})
    return this.login(created)
  }
}
