import { Injectable } from '@nestjs/common';
import { CreateProdutoDto } from './dto/create-produto.dto.js';
import { UpdateProdutoDto, UpdateVendaProduto } from './dto/update-produto.dto.js';
import { EstoqueRepository } from './repositories/estoque-repository.dtos.js';

@Injectable()
export class EstoqueService {
  constructor(private readonly estoqueRepository: EstoqueRepository) {}

  criarProdutoService(createProdutoDto: CreateProdutoDto, files: { fotos?: Express.Multer.File[]; video?: Express.Multer.File[] }){
    return this.estoqueRepository.criarProdutoRepository(createProdutoDto, this.mapearArquivos(files?.fotos), this.mapearArquivos(files?.video));
  }

  async buscarProdutosService(cursor?: string, busca?: string){
    return await this.estoqueRepository.buscarProdutosRepository(cursor, busca);
  }

  buscarProdutoService(id: string){
    return this.estoqueRepository.buscarProdutoRepository(id);
  }

  atualizarProdutoService(id: string, updateProdutoDto: UpdateProdutoDto, files?: { fotos?: Express.Multer.File[]; video?: Express.Multer.File[] },){
    return this.estoqueRepository.atualizarProdutoRepository(id, updateProdutoDto, this.mapearArquivos(files?.fotos), this.mapearArquivos(files?.video));
  }

  atualizarVendaProdutoService(id: string, updateVendaProduto: UpdateVendaProduto){
    // criar registro de venda
    return this.estoqueRepository.atualizarVendaRepository(id, updateVendaProduto);
  }

  deletarProdutoService(id: string){
    return this.estoqueRepository.deletarProdutoRepository(id);
  }

  private mapearArquivos(arquivos: Express.Multer.File[] = []) {
    return arquivos.map((f) => ({
      url_arquivo: `/uploads/${f.filename}`,
      local_arquivo: f.path,
    }));
  }

}
