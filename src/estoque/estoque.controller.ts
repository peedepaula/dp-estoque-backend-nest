import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EstoqueService } from './estoque.service.js';
import { CreateEstoqueDto } from './dto/create-estoque.dto.js';
import { UpdateEstoqueDto } from './dto/update-estoque.dto.js';

@Controller('estoque')
export class EstoqueController {
  constructor(private readonly estoqueService: EstoqueService) {}

  @Post("produto")
  create(@Body() createEstoqueDto: CreateEstoqueDto) {
    return this.estoqueService.create(createEstoqueDto);
  }

  @Get("produtos")
  findAll() {
    return this.estoqueService.findAll();
  }

  @Get('produtos/:id')
  findOne(@Param('id') id: string) {
    return this.estoqueService.findOne(+id);
  }

  @Patch('produtos/:id')
  update(@Param('id') id: string, @Body() updateEstoqueDto: UpdateEstoqueDto) {
    return this.estoqueService.update(+id, updateEstoqueDto);
  }

  @Delete('produtos/:id')
  remove(@Param('id') id: string) {
    return this.estoqueService.remove(+id);
  }
}
