import { IsEnum, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { TipoEstado } from "../../generated/prisma/enums.js";
import { Type } from "class-transformer";

export class BaseProdutoDto {
    @IsString({message: 'O nome deve ser um texto. '})
    nome!: string;

    @IsOptional()
    @IsString({message: 'A descrição deve ser um texto. '})
    descricao?: string;
    
    @Type(() => Number)
    @IsNumber({}, {message: 'A quantidade deve ser um número.'})
    @Min(1, {message: 'O quantidade deve ser maior que 0'})
    quantidade!: number;
    
    @Type(() => Number)
    @IsNumber({}, {message: 'A quantidade deve ser um número.'})
    @Min(0.01, {message: 'O preço minímo deve ser maior que 0,01'})
    valorMinimo!: number;
    
    @Type(() => Number)
    @IsNumber({}, {message: 'A quantidade deve ser um número.'})
    @Min(0.01, {message: 'O preço máximo deve ser maior que 0,01'})
    valorMaximo!: number;
    
    @IsString({message: 'A localização deve ser um texto. '})
    localizacao!: string;

    @IsEnum(TipoEstado)
    estado!: TipoEstado;
    
    @IsOptional()
    @Type(() => Number)
    @IsNumber({}, {message: 'A de vendidos deve ser um número.'})
    vendidos!: number;
}