import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service.js";
import { CreateRegistroDto } from "../dto/create-registro.dto.js";
import { UpdateRegistroDto } from "../dto/update-registro.dto.js";

@Injectable()
export class RegistroRepository {
    constructor (private readonly prisma: PrismaService) {}

  criarRegistroRepository(createRegistroDto: CreateRegistroDto){
    return this.prisma.registro.create({
        data: createRegistroDto
    })
  }

  buscarRegistrosRepository(){
    return this.prisma.registro.findMany({
      orderBy: {
        criadoEm: 'desc'
      },
      where: {
        apagado: false
      },
      select: {
        id: true,
        valor: true,
        produtoId: true,
        tipo: true,
        criadoEm: true,
        produto: {
          select: { id: true, nome: true }
        }
      }
    });
  }

  async buscarRegistroRepository(id: string){
    return await this.prisma.registro.findUnique({
        where: { id },
        select: {
          id: true,
          valor: true,
          produtoId: true,
          tipo: true,
          criadoEm: true,
          descricao: true,
          quantidade: true,
          atualizadoEm: true,
          apagado: true,
          produto: {
            select: { id: true, nome: true }
          }
        }
    })
  }

  atulizarResgitroRepository(id: string, updateRegistroDto: UpdateRegistroDto){
    return this.prisma.registro.update({
        where: { id },
        data: updateRegistroDto
    })
  }

  deletarServiceRepository(id: string){
    return this.prisma.registro.update({
        where: { id },
        data: { apagado: true }
    })
  }
}