import { IsEnum, IsNumber, IsOptional, IsString, IsUUID, Min } from "class-validator";
import { TipoRegistro } from "../../generated/prisma/enums.js"
import { Type } from "class-transformer";

export class BaseRegistroDto {
  @Type(() => Number)
  @IsNumber({}, {message: 'O Preço deve ser um número.'})
  @Min(0.01, {message: 'O preço deve ser maior que 0,01'})
  valor: number;

  @IsString({message: 'A descrição deve ser um texto.'})
  descricao!: string;

  @IsOptional()
  @IsUUID()
  produtoId?: string

  @Type(() => Number)
  @IsNumber({}, {message: 'A quantidade deve ser um número.'})
  quantidade!: number;

  @IsEnum(TipoRegistro, { message: 'O tipo de registro é inválido.' })
  tipo: TipoRegistro;
}
