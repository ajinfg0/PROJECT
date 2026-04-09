"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1774661750061 = void 0;
class Init1774661750061 {
    name = 'Init1774661750061';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "addresses" ("addressId" SERIAL NOT NULL, "addressType" text NOT NULL, "street" text NOT NULL, "city" text NOT NULL, "state" text NOT NULL, "pincode" text NOT NULL, "country" text NOT NULL, "student_id" integer NOT NULL, CONSTRAINT "PK_ff59275f5928941ce06f1d8890c" PRIMARY KEY ("addressId"))`);
        await queryRunner.query(`ALTER TABLE "addresses" ADD CONSTRAINT "FK_5f1c162391c14288d82aaed7c07" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "addresses" DROP CONSTRAINT "FK_5f1c162391c14288d82aaed7c07"`);
        await queryRunner.query(`DROP TABLE "addresses"`);
    }
}
exports.Init1774661750061 = Init1774661750061;
//# sourceMappingURL=1774661750061-init.js.map