import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class UsuarioEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    nome!: string;

    @Column({unique: true})
    email!: string;

    @Column({name: 'senha_hash'})
    senhaHash!: string;

    @CreateDateColumn({name: 'criado_em'})
    criadoEm!: Date;

    @UpdateDateColumn({name: 'atualizado_em'})
    atualizadoEm!: Date;
}