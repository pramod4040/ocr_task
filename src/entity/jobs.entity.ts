import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Jobs {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    extracted_bill_id: string

    @Column()
    image: string

    @Column()
    status: string // can be used enum

    @Column({ type: 'jsonb', nullable: true})
    result: Record<string, any>

}