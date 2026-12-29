import { Column, CreateDateColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"


export class ProdutoEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    nome!: string;

    @Column({ type: 'text', default: 'Sem descrição.' })
    descricao!: string;

    @Column({type: 'int', default: 0})
    quantidade!: number;

    @Column({ name: 'valor_minimo', type: 'decimal', precision: 10, scale: 2, default: 0 })
    valorMinimo!: number;

    @Column({ name: 'valor_minimo', type: 'decimal', precision: 10, scale: 2, default: 0 })
    valorMaximo!: number;

    @Column({nullable: true})
    localizacao!: string;

    @Column()
    estado!: string;

    @Column({type: 'int', default: 0})
    vendidos!: number;

    @CreateDateColumn({name: 'criado_em'})
    criadoEm: Date;

    @UpdateDateColumn({name: 'atualizado_em'})
    atualizadoEm: Date;

    @Column()
    fotos?: string[];

    @Column()
    videos?: string[];
}