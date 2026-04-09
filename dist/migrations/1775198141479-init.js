"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1775198141479 = void 0;
class Init1775198141479 {
    name = 'Init1775198141479';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "students" ADD "age" integer NOT NULL DEFAULT 18`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "students" DROP COLUMN "age"`);
    }
}
exports.Init1775198141479 = Init1775198141479;
//# sourceMappingURL=1775198141479-init.js.map