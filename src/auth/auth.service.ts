import { Injectable, UnauthorizedException } from '@nestjs/common';
import { EntrarAuthDto } from './dto/entrar-auth.dto.js';
import bcrypt from 'bcrypt';
import { AuthRepository } from './repositories/auth.repository.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtService
  ) {}

  async authEntrarService(entrarAuthDto: EntrarAuthDto){
    const usuario  = await this.authRepository.buscarPorEmail(entrarAuthDto.email);

    if(!usuario){
      throw new UnauthorizedException('E-mail ou senha incorretos');
    }

    const senhaValida = await bcrypt.compare(
      entrarAuthDto.senha,
      usuario.senhaHash
    );

    if(!senhaValida){
      throw new UnauthorizedException('E-mail ou senha incorretos')
    }

    const token = await this.jwtService.signAsync({
      sub: usuario.id,
      email: usuario.email
    })

    return {
      nome: usuario.nome,
      email: usuario.email,
      token: token
    };
  }

  async retornarUsuario(id: string) {
    const usuario = await this.authRepository.buscarPorId(id);

    if (!usuario) {
      throw new UnauthorizedException('Usuário não encontrado');
    }

    return { nome: usuario.nome, email: usuario.email };
  }

  async gerarHashSenha(senha: string): Promise<string>{
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(senha, salt);
  }
}
