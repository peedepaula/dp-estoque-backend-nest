import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix('api');

  app.enableCors({
    origin: ['http://localhost:4200', 'http://192.168.0.108:4200'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true
  })

  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));

  app.useStaticAssets(join(process.cwd(), "uploads"), { prefix: "/uploads" });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
