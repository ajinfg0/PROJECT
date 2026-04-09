import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1775198141479 implements MigrationInterface {
    name = 'Init1775198141479'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "students" ADD "age" integer NOT NULL DEFAULT 18`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "students" DROP COLUMN "age"`);
    }

}
