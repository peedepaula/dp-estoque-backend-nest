import { Injectable } from '@nestjs/common';
import { AnalyticsRepository } from './repositories/analytics-repository.dtos.js';

@Injectable()
export class AnalyticsService {
  constructor(private readonly analyticsRepository: AnalyticsRepository) {}

  async analyticsGeralService() {
    const agora = new Date(Date.now() - 3 * 60 * 60 * 1000);
    const ano = agora.getUTCFullYear();
    const mes = agora.getUTCMonth();

    const [produtos, totaisMes, totaisHoje] = await Promise.all([
      this.analyticsRepository.buscarProdutos(),
      this.totais(new Date(Date.UTC(ano, mes, 1, 3))),
      this.totais(new Date(Date.UTC(ano, mes, agora.getUTCDate(), 3))),
    ]);

    const totalEmProdutos = produtos.reduce(
      (soma, p) => soma + (p.quantidade - p.vendidos) * Number(p.valorMinimo), 0);

    return {
      totalProdutos: produtos.length,
      totalEmProdutos,
      vendasMes: totaisMes.totalVendido,
      comprasMes: totaisMes.totalComprado,
      vendasHoje: totaisHoje.totalVendido,
      comprasHoje: totaisHoje.totalComprado,
    };
  }

  analyticsRegistrosService() {
    return this.totais();
  }

  private async totais(desde?: Date) {
    const grupos = await this.analyticsRepository.somarRegistros(desde);
    const venda = grupos.find((g) => g.tipo === 'venda')?._sum;
    const compra = grupos.find((g) => g.tipo === 'compra')?._sum;

    return {
      totalVendido: Number(venda?.valor ?? 0),
      totalComprado: Number(compra?.valor ?? 0),
      itensVendidos: venda?.quantidade ?? 0,
      itensComprados: compra?.quantidade ?? 0,
    };
  }
}
