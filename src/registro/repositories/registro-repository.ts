import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service.js";
import { CreateRegistroDto } from "../dto/create-registro.dto.js";
import { UpdateRegistroDto } from "../dto/update-registro.dto.js";
import { TipoRegistro } from "../../generated/prisma/enums.js";

@Injectable()
export class RegistroRepository {
    constructor (private readonly prisma: PrismaService) {}

  criarRegistroRepository(createRegistroDto: CreateRegistroDto){
    return this.prisma.registro.create({
        data: createRegistroDto
    })
  }

  async buscarRegistrosRepository(cursor?: string, busca?: string){
    const limite = 20;
    const termo = busca?.trim().toLowerCase();

    const texto = { contains: termo, mode: 'insensitive' as const };
    const tipos = Object.values(TipoRegistro).filter((t) => termo && t.startsWith(termo));

    const data = termo?.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    const inicio = data && new Date(Date.UTC(+data[3], +data[2] - 1, +data[1], 3));
    const fim = inicio && new Date(inicio.getTime() + 24 * 60 * 60 * 1000);

    const registros = await this.prisma.registro.findMany({
      take: limite + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ criadoEm: 'desc' }, { id: 'desc' }],
      where: {
        apagado: false,
        ...(termo && {
          OR: [
            { descricao: texto },
            { produto: { is: { nome: texto } } },
            ...(tipos.length ? [{ tipo: { in: tipos } }] : []),
            ...(inicio && fim ? [{ criadoEm: { gte: inicio, lt: fim } }] : []),
          ],
        }),
      },
      select: {
        id: true,
        valor: true,
        produtoId: true,
        tipo: true,
        criadoEm: true,
        produto: { select: { id: true, nome: true } },
      },
    });

    const temMais = registros.length > limite;
    const itens = registros.slice(0, limite);

    return { itens, proximoCursor: temMais ? itens[itens.length - 1].id : null };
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