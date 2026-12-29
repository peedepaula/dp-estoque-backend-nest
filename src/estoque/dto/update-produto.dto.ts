import { PartialType } from '@nestjs/mapped-types';
import { Transform } from 'class-transformer';
import { IsArray, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';
import { CreateProdutoDto } from './create-produto.dto.js';

export class UpdateProdutoDto extends PartialType(CreateProdutoDto) {
  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value !== 'string') return value;
    try { return JSON.parse(value); } catch { return value; }
  })
  @IsArray()
  @IsUUID('all', { each: true })
  fotosRemovidas?: string[];

  @IsOptional()
  @IsUUID()
  videoRemovido?: string;
}

export class UpdateVendaProduto{
  @IsNumber({}, {message: 'A quantidade deve ser um número.'})
  @Min(0.01, {message: 'O preço máximo deve ser maior que 0,01'})
  vendidos!: number

  @IsNumber({}, {message: 'A quantidade deve ser um número.'})
  @Min(0.01, {message: 'O preço máximo deve ser maior que 0,01'})
  precoUnitario!: number;
}