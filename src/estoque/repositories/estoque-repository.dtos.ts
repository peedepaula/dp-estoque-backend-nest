import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { promises as fs } from "fs";
import { PrismaService } from "../../database/prisma.service.js";
import { UpdateProdutoDto, UpdateVendaProduto } from "../dto/update-produto.dto.js";
import { CreateProdutoDto } from "../dto/create-produto.dto.js";
import { TipoEstado, TipoRegistro } from "../../generated/prisma/enums.js";

type Arquivo = { url_arquivo: string; local_arquivo: string };

@Injectable()
export class EstoqueRepository {
    constructor(private readonly prisma: PrismaService) {}

    criarProdutoRepository(createProdutoDto: CreateProdutoDto, fotos: Arquivo[], videos: Arquivo[]) {
        return this.prisma.produto.create({
            data: {
                ...createProdutoDto,
                fotos: fotos.length ? { create: fotos } : undefined,
                videos: videos.length ? { create: videos } : undefined,
            },
            include: { fotos: true, videos: true },
        });
    }

    async buscarProdutosRepository(cursor?: string, busca?: string){
        const limite = 20;
        const termo = busca?.trim().toLowerCase();

        const numero = Number(termo?.replace('r$', '').replace(/\./g, '').replace(',', '.').trim());
        const ehValor = !!termo && Number.isFinite(numero) && Math.abs(numero) < 100_000_000;

        const estados = Object.values(TipoEstado).filter((e) => termo && e.startsWith(termo));
        const texto = { contains: termo, mode: 'insensitive' as const };

        const produtos = await this.prisma.produto.findMany({
            take: limite+1,
            ...(cursor && {cursor: {id: cursor}, skip: 1}),
            where: {
                apagado: false,
                ...(termo && {
                OR: [
                    { nome: texto },
                    { descricao: texto },
                    { localizacao: texto },
                    ...(estados.length ? [{ estado: { in: estados } }] : []),
                    ...(ehValor ? [{ valorMinimo: numero }, { valorMaximo: numero }] : []),
                ]
            }),

            },
            select:{
                id: true,
                nome: true,
                descricao: true,
                quantidade: true,
                vendidos: true,
                valorMinimo: true,
                valorMaximo: true,
                fotos: {
                    select: {
                        id: true,
                        url_arquivo: true
                    }
                },
            },
            orderBy:[
                {criadoEm: 'desc'}, {id: 'desc'}
            ]
        });

        const itens = produtos.slice(0, limite);
        const proximoCursor = produtos.length > limite ? itens[itens.length - 1].id : null;

        return {itens, proximoCursor}
    }

    buscarProdutoRepository(id: string){
        return this.prisma.produto.findUnique({
            where: {
                id: id, apagado: false

            },
            include: {
                fotos: true,
                videos: true,
            },
        })
    }

    private async apagarArquivos(arquivos: { local_arquivo: string }[]) {
        await Promise.all(arquivos.map(a => fs.unlink(a.local_arquivo).catch(() => {})));
    }

    async atualizarProdutoRepository(
        id: string,
        updateProdutoDto: UpdateProdutoDto,
        fotos: Arquivo[],
        videos: Arquivo[],
    ) {
        const { fotosRemovidas = [], videoRemovido, ...dados } = updateProdutoDto;

        const produto = await this.prisma.produto.findFirst({
            where: { id, apagado: false },
            include: { fotos: true, videos: true },
        });

        if (!produto) {
            await this.apagarArquivos([...fotos, ...videos]);
            throw new NotFoundException('Produto não encontrado.');
        }

        const fotosParaApagar = produto.fotos.filter(f => fotosRemovidas.includes(f.id));

        if (produto.fotos.length - fotosParaApagar.length + fotos.length > 4) {
            await this.apagarArquivos(fotos);
            throw new BadRequestException('O produto pode ter no máximo 4 fotos.');
        }

        const videosParaApagar = videos.length
            ? produto.videos
            : produto.videos.filter(v => v.id === videoRemovido);

        const atualizado = await this.prisma.produto.update({
            where: { id },
            data: {
                ...dados,
                fotos: {
                    deleteMany: { id: { in: fotosParaApagar.map(f => f.id) } },
                    create: fotos,
                },
                videos: {
                    deleteMany: { id: { in: videosParaApagar.map(v => v.id) } },
                    create: videos,
                },
            },
            include: { fotos: true, videos: true },
        });

        await this.apagarArquivos([...fotosParaApagar, ...videosParaApagar]);

        return atualizado;
    }

    atualizarVendaRepository(id: string, { vendidos, precoUnitario }: UpdateVendaProduto) {
    return this.prisma.$transaction(async (tx) => {
        const produto = await tx.produto.findUnique({ where: { id } });
        if (!produto) throw new NotFoundException('Produto não encontrado.');

        // só atualiza se ainda houver quantidade disponível
        const { count } = await tx.produto.updateMany({
        where: { id, vendidos: { lte: produto.quantidade - vendidos } },
        data: { vendidos: { increment: vendidos } },
        });
        if (count === 0) throw new BadRequestException('Quantidade indisponível no estoque.');

        await tx.registro.create({
        data: {
            produtoId: id,
            quantidade: vendidos,
            valor: Number((vendidos * precoUnitario).toFixed(2)),
            descricao: `Venda de ${vendidos}x ${produto.nome}`,
            tipo: TipoRegistro.venda,
        },
        });

        return tx.produto.findUnique({ where: { id } });
    });
    }
    deletarProdutoRepository(id: string){
        return this.prisma.produto.update({
            where: { id, apagado: false },
            data: { apagado: true}
        })
    }
}