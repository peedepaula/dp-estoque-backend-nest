import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service.js";;


@Injectable()
export class AnalyticsRepository {
  constructor(private readonly prisma: PrismaService) {}

  somarRegistros(desde?: Date) {
    return this.prisma.registro.groupBy({
      by: ['tipo'],
      where: { apagado: false, ...(desde && { criadoEm: { gte: desde } }) },
      _sum: { valor: true, quantidade: true },
    });
  }

  buscarProdutos() {
    return this.prisma.produto.findMany({
      where: { apagado: false },
      select: { quantidade: true, vendidos: true, valorMinimo: true },
    });
  }
}