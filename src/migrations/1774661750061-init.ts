import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1774661750061 implements MigrationInterface {
    name = 'Init1774661750061'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "addresses" ("addressId" SERIAL NOT NULL, "addressType" text NOT NULL, "street" text NOT NULL, "city" text NOT NULL, "state" text NOT NULL, "pincode" text NOT NULL, "country" text NOT NULL, "student_id" integer NOT NULL, CONSTRAINT "PK_ff59275f5928941ce06f1d8890c" PRIMARY KEY ("addressId"))`);
        await queryRunner.query(`ALTER TABLE "addresses" ADD CONSTRAINT "FK_5f1c162391c14288d82aaed7c07" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "addresses" DROP CONSTRAINT "FK_5f1c162391c14288d82aaed7c07"`);
        await queryRunner.query(`DROP TABLE "addresses"`);
    }

}
