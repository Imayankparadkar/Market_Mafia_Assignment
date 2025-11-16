import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import * as process from 'process'
import helmet from 'helmet'

async function bootstrap(){
  // If we're running the worker, DO NOT start the HTTP server
  if (process.env.WORKER === '1') {
    console.log("Worker mode: NOT starting HTTP server.")
    const app = await NestFactory.createApplicationContext(AppModule)
    return
  }

  const app = await NestFactory.create(AppModule)
  app.setGlobalPrefix('api')
  app.use(helmet())
  app.enableCors({ origin: process.env.FRONTEND_URL || 'http://localhost:3001' })
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3000)
  console.log('Backend running on', await app.getUrl())
}

bootstrap()
