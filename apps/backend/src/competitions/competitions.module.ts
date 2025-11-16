import { Module } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { CompetitionsService } from './competitions.service'
import { CompetitionsController } from './competitions.controller'

@Module({
  controllers:[CompetitionsController],
  providers:[CompetitionsService, PrismaService]
})
export class CompetitionsModule{}
