import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RegistroService } from './registro.service.js';
import { CreateRegistroDto } from './dto/create-registro.dto.js';
import { UpdateRegistroDto } from './dto/update-registro.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('registro')
export class RegistroController {
  constructor(private readonly registroService: RegistroService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createRegistroDto: CreateRegistroDto) {
    return this.registroService.criarRegistroService(createRegistroDto);
  }

  @Get("registros")
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.registroService.buscarRegistrosService();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.registroService.buscarRegistroService(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() updateRegistroDto: UpdateRegistroDto) {
    return this.registroService.atulizarResgitroService(id, updateRegistroDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.registroService.deletarServiceService(id);
  }
}
