"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1774847055519 = void 0;
class Init1774847055519 {
    name = 'Init1774847055519';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "students" DROP CONSTRAINT "FK_fb3eff90b11bddf7285f9b4e281"`);
        await queryRunner.query(`ALTER TABLE "students" DROP COLUMN "user_id"`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "students" ADD "user_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "students" ADD CONSTRAINT "FK_fb3eff90b11bddf7285f9b4e281" FOREIGN KEY ("user_id") REFERENCES "user_table"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }
}
exports.Init1774847055519 = Init1774847055519;
//# sourceMappingURL=1774847055519-init.js.map