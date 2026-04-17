import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1776411885787 implements MigrationInterface {
    name = 'Init1776411885787'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "extracted_bill" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "status" character varying NOT NULL, "image" character varying NOT NULL, "result" jsonb, CONSTRAINT "PK_e1ce0cac6edb4acdf8ee381adc0" PRIMARY KEY ("id"),  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(), "updated_at" TIMESTAMP NOT NULL DEFAULT NOW())`);
        await queryRunner.query(`ALTER TABLE "jobs" ADD "extracted_bill_id" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "jobs" DROP COLUMN "extracted_bill_id"`);
        await queryRunner.query(`ALTER TABLE "jobs" ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "jobs" ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`DROP TABLE "extracted_bill"`);
    }

}
