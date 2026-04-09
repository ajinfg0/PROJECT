"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1774613765778 = void 0;
class Init1774613765778 {
    name = 'Init1774613765778';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "courses" ("courseId" BIGSERIAL NOT NULL, "courseName" character varying(100) NOT NULL, "courseCode" character varying(100) NOT NULL, "duration" integer NOT NULL, "totalFee" numeric(10,2) NOT NULL, "description" text NOT NULL, "status" text NOT NULL, CONSTRAINT "UQ_2a2fd7a82d6a1df5ce506dc81ff" UNIQUE ("courseCode"), CONSTRAINT "PK_70d5a4a8bfdf595743eb9f81f82" PRIMARY KEY ("courseId"))`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "courses"`);
    }
}
exports.Init1774613765778 = Init1774613765778;
//# sourceMappingURL=1774613765778-init.js.map