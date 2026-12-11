import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EstoqueModule } from './estoque/estoque.module.js';
import { AnalyticsModule } from './analytics/analytics.module.js';
import { RegistroModule } from './registro/registro.module.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './database/prisma.module.js';


@Module({
  imports: [EstoqueModule, AnalyticsModule, RegistroModule, AuthModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
