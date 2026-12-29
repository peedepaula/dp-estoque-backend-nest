import { BaseProdutoDto } from "./base-produto.dto.js";

export class ResponseProduto extends BaseProdutoDto {
    id!: string;
    fotos?: string[];
    videos?: string[];
    criadoEm: Date;
    atualizadoEm: Date;
}