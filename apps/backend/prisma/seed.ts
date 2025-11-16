import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'
const prisma = new PrismaClient()

async function main(){
  await prisma.mailbox.deleteMany()
  await prisma.registration.deleteMany()
  await prisma.competition.deleteMany()
  await prisma.user.deleteMany()

  const passwordHash = await bcrypt.hash('password123', 10)

  const organizer1 = await prisma.user.create({data:{name:'Org One',email:'org1@example.com',password:passwordHash,role:'ORGANIZER'}})
  const organizer2 = await prisma.user.create({data:{name:'Org Two',email:'org2@example.com',password:passwordHash,role:'ORGANIZER'}})

  const users = []
  for(let i=1;i<=5;i++){
    users.push(await prisma.user.create({data:{name:`User${i}`,email:`user${i}@example.com`,password:passwordHash,role:'PARTICIPANT'}}))
  }

  for(let i=1;i<=5;i++){
    await prisma.competition.create({data:{title:`Comp ${i}`,description:'Sample competition',tags:['tag1','tag2'],capacity:5,regDeadline:new Date(Date.now()+1000*60*60*24*7),startsAt:new Date(Date.now()+1000*60*60*24*(i+1)),createdBy:organizer1.id}})
  }

  console.log('Seeded users with password: password123 (for testing)')
}

main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>process.exit())
