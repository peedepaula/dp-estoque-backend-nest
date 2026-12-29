import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { RegistroService } from './registro.service.js';
import { CreateRegistroDto } from './dto/create-registro.dto.js';
import { UpdateRegistroDto } from './dto/update-registro.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('registro')
export class RegistroController {
  constructor(private readonly registroService: RegistroService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  criarRegistroController(@Body() createRegistroDto: CreateRegistroDto) {
    return this.registroService.criarRegistroService(createRegistroDto);
  }

  @Get("registros")
  @UseGuards(JwtAuthGuard)
  async buscarRegistrosController(@Query('cursor') cursor?: string, @Query('busca') busca?: string) {
    return await this.registroService.buscarRegistrosService(cursor, busca);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  buscarRegistroController(@Param('id') id: string) {
    return this.registroService.buscarRegistroService(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  atulizarResgitroController(@Param('id') id: string, @Body() updateRegistroDto: UpdateRegistroDto) {
    return this.registroService.atulizarResgitroService(id, updateRegistroDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  deletarServiceController(@Param('id') id: string) {
    return this.registroService.deletarServiceService(id);
  }
}
