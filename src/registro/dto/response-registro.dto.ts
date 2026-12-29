export class ProdutoResumoDto {
  id!: string;
  nome!: string;
}

export class ResponseRegistroDto {
  id!: string;
  criadoEm: Date;
  atualizadoEm: Date;
  apagado: boolean;
  produto!: ProdutoResumoDto | null;
}
