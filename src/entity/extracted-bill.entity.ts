import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ExtractedBill {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    status: string

    @Column()
    image: string

    @Column({ type: 'jsonb', nullable: true})
    result: Record<string, any>

}