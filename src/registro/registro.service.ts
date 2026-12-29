import { Injectable } from '@nestjs/common';
import { CreateRegistroDto } from './dto/create-registro.dto.js';
import { UpdateRegistroDto } from './dto/update-registro.dto.js';
import { RegistroRepository } from './repositories/registro-repository.js';

@Injectable()
export class RegistroService {
  constructor(private readonly registroRepository: RegistroRepository) {}

  criarRegistroService(createRegistroDto: CreateRegistroDto){
    return this.registroRepository.criarRegistroRepository(createRegistroDto);
  }

  async buscarRegistrosService(cursor?: string, busca?: string){
    return await this.registroRepository.buscarRegistrosRepository(cursor, busca);
  }

  async buscarRegistroService(id: string){
    const registro = await this.registroRepository.buscarRegistroRepository(id);
    console.log("Regsitro full: ", registro)
    return registro;
  }

  atulizarResgitroService(id: string, updateRegistroDto: UpdateRegistroDto){
    return this.registroRepository.atulizarResgitroRepository(id, updateRegistroDto);
  }

  deletarServiceService(id: string){
    return this.registroRepository.deletarServiceRepository(id);
  }
}
