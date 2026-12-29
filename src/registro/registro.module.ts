import { Module } from '@nestjs/common';
import { RegistroService } from './registro.service.js';
import { RegistroController } from './registro.controller.js';
import { RegistroRepository } from './repositories/registro-repository.js';

@Module({
  controllers: [RegistroController],
  providers: [RegistroService, RegistroRepository],
})
export class RegistroModule {}
