import { IsEmail, IsString, isString, MinLength } from "class-validator";

export class EntrarAuthDto {
    @IsString({message: 'O e-mail deve ser um texto.'})
    @IsEmail({}, {message: 'Informe um e-mail válido.'})
    email!: string;

    @IsString({message: 'Senha deve ser um texto.'})
    @MinLength(6, {message: 'A senha deve conter pelo menos 6 digitos.'})
    senha!: string;
}
