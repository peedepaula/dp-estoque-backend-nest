import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EstoqueModule } from './estoque/estoque.module.js';
import { AnalyticsModule } from './analytics/analytics.module.js';
import { RegistroModule } from './registro/registro.module.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './database/prisma.module.js';
import { JwtModule } from '@nestjs/jwt';


@Module({
  imports: [
      JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '15d'}
    }),

    EstoqueModule,
    AnalyticsModule,
    RegistroModule,
    AuthModule,
    PrismaModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
