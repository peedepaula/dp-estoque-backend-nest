import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { EntrarAuthDto } from './dto/entrar-auth.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { UsuarioAtual } from './decorators/usuario-atual.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("entrar")
  authEntrarController(@Body() entrarAuthDto: EntrarAuthDto) {
    return this.authService.authEntrarService(entrarAuthDto);
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  me(@UsuarioAtual() usuario: {sub: string; email: string}) {
    return this.authService.retornarUsuario(usuario.sub);
  }
}
