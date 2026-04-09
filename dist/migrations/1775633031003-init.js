"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1775633031003 = void 0;
class Init1775633031003 {
    name = 'Init1775633031003';
    async up(queryRunner) {
        await queryRunner.query(`CREATE SEQUENCE IF NOT EXISTS "fees_feesId_seq" OWNED BY "fees"."feesId"`);
        await queryRunner.query(`ALTER TABLE "fees" ALTER COLUMN "feesId" SET DEFAULT nextval('"fees_feesId_seq"')`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "fees" ALTER COLUMN "feesId" DROP DEFAULT`);
        await queryRunner.query(`DROP SEQUENCE "fees_feesId_seq"`);
    }
}
exports.Init1775633031003 = Init1775633031003;
//# sourceMappingURL=1775633031003-init.js.map