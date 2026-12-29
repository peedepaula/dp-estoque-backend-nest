import { Module } from '@nestjs/common';
import { EstoqueService } from './estoque.service.js';
import { EstoqueController } from './estoque.controller.js';
import { EstoqueRepository } from './repositories/estoque-repository.dtos.js';

@Module({
  controllers: [EstoqueController],
  providers: [EstoqueService, EstoqueRepository],
})
export class EstoqueModule {}
