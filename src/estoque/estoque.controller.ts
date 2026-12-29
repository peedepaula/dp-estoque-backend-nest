import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, BadRequestException, UploadedFiles, UseInterceptors, Query } from '@nestjs/common';
import { EstoqueService } from './estoque.service.js';
import { CreateProdutoDto } from './dto/create-produto.dto.js';
import { UpdateProdutoDto, UpdateVendaProduto } from './dto/update-produto.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";

const storage = diskStorage({
  destination: "./uploads",
  filename: (_req, file, cb) => cb(null, `${randomUUID()}${extname(file.originalname)}`),
});

type Arquivos = { fotos?: Express.Multer.File[]; video?: Express.Multer.File[] };

const uploadProduto = FileFieldsInterceptor(
  [
    { name: "fotos", maxCount: 4 },
    { name: "video", maxCount: 1 },
  ],
  {
    storage,
    limits: { fileSize: 15 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      const ok =
        (file.fieldname === "fotos" && /^image\/(jpeg|png|webp)$/.test(file.mimetype)) ||
        (file.fieldname === "video" && /^video\/(mp4|quicktime|webm)$/.test(file.mimetype));
      ok ? cb(null, true) : cb(new BadRequestException("Tipo de arquivo inválido."), false);
    },
  },
);

@Controller('estoque')
export class EstoqueController {
  constructor(private readonly estoqueService: EstoqueService) {}

  @Post("produto")
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(uploadProduto)
  criarProdutoController(
    @Body() createProdutoDto: CreateProdutoDto,
    @UploadedFiles() files: Arquivos,
  ) {
    return this.estoqueService.criarProdutoService(createProdutoDto, files);
  }

  @Get("produtos")
  @UseGuards(JwtAuthGuard)
  async buscarProdutosController(@Query('cursor') cursor?: string, @Query('busca') busca?: string) {
    return await this.estoqueService.buscarProdutosService(cursor, busca);
  }

  @Get('produto/:id')
  @UseGuards(JwtAuthGuard)
  buscarProdutoController(@Param('id') id: string) {
    return this.estoqueService.buscarProdutoService(id);
  }

  @Patch('produto/:id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(uploadProduto)
  atualizarProdutoController(@Param('id') id: string, @Body() updateProdutoDto: UpdateProdutoDto, @UploadedFiles() files: Arquivos) {
    return this.estoqueService.atualizarProdutoService(id, updateProdutoDto, files);
  }

  @Patch('produto/venda/:id')
  @UseGuards(JwtAuthGuard)
  atualizarVendaProdutoController(@Param('id') id: string, @Body() updateVendaProduto: UpdateVendaProduto){
    return this.estoqueService.atualizarVendaProdutoService(id, updateVendaProduto)
  }

  @Delete('produto/:id')
  @UseGuards(JwtAuthGuard)
  deletarProdutoController(@Param('id') id: string) {
    return this.estoqueService.deletarProdutoService(id);
  }
}