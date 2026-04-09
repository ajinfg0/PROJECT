import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1774613765778 implements MigrationInterface {
    name = 'Init1774613765778'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "courses" ("courseId" BIGSERIAL NOT NULL, "courseName" character varying(100) NOT NULL, "courseCode" character varying(100) NOT NULL, "duration" integer NOT NULL, "totalFee" numeric(10,2) NOT NULL, "description" text NOT NULL, "status" text NOT NULL, CONSTRAINT "UQ_2a2fd7a82d6a1df5ce506dc81ff" UNIQUE ("courseCode"), CONSTRAINT "PK_70d5a4a8bfdf595743eb9f81f82" PRIMARY KEY ("courseId"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "courses"`);
    }

}
