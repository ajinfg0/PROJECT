import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1775633031003 implements MigrationInterface {
    name = 'Init1775633031003'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE SEQUENCE IF NOT EXISTS "fees_feesId_seq" OWNED BY "fees"."feesId"`);
        await queryRunner.query(`ALTER TABLE "fees" ALTER COLUMN "feesId" SET DEFAULT nextval('"fees_feesId_seq"')`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "fees" ALTER COLUMN "feesId" DROP DEFAULT`);
        await queryRunner.query(`DROP SEQUENCE "fees_feesId_seq"`);
    }

}
