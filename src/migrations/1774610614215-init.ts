import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1774610614215 implements MigrationInterface {
    name = 'Init1774610614215'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "students" ("id" SERIAL NOT NULL, "student_name" character varying(100) NOT NULL, "DOB" date NOT NULL, "gender" text, "phone" character varying(15) NOT NULL, "email" text NOT NULL, "admissionDate" TIMESTAMP NOT NULL DEFAULT now(), "photo" text, "student_id" character varying NOT NULL, "user_id" integer NOT NULL, CONSTRAINT "UQ_317b86154bca256bdf5432f134c" UNIQUE ("phone"), CONSTRAINT "UQ_25985d58c714a4a427ced57507b" UNIQUE ("email"), CONSTRAINT "UQ_ba36f3e3743f80d1cdc51020103" UNIQUE ("student_id"), CONSTRAINT "PK_7d7f07271ad4ce999880713f05e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "students" ADD CONSTRAINT "FK_fb3eff90b11bddf7285f9b4e281" FOREIGN KEY ("user_id") REFERENCES "user_table"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "students" DROP CONSTRAINT "FK_fb3eff90b11bddf7285f9b4e281"`);
        await queryRunner.query(`DROP TABLE "students"`);
    }

}
