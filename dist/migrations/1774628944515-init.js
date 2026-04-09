"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1774628944515 = void 0;
class Init1774628944515 {
    name = 'Init1774628944515';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "fees" ("feesId" integer NOT NULL, "amountPaid" numeric(10,2) NOT NULL, "paymentDate" TIMESTAMP NOT NULL DEFAULT now(), "paymentMode" text NOT NULL, "transactionId" character varying, "paymentStatus" text NOT NULL, "enroll_id" bigint NOT NULL, CONSTRAINT "UQ_e741596fce3e914c1ffe397d241" UNIQUE ("transactionId"), CONSTRAINT "PK_4555493814cc8b8e6b13cd62272" PRIMARY KEY ("feesId"))`);
        await queryRunner.query(`ALTER TABLE "fees" ADD CONSTRAINT "FK_09a00754a7d3609df059e2d7a85" FOREIGN KEY ("enroll_id") REFERENCES "enrollments"("enrollId") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "fees" DROP CONSTRAINT "FK_09a00754a7d3609df059e2d7a85"`);
        await queryRunner.query(`DROP TABLE "fees"`);
    }
}
exports.Init1774628944515 = Init1774628944515;
//# sourceMappingURL=1774628944515-init.js.map