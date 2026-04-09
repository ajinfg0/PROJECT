"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1774592013887 = void 0;
class Init1774592013887 {
    name = 'Init1774592013887';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "user_table" ("user_id" SERIAL NOT NULL, "user_name" character varying(100) NOT NULL, "role" character varying(50) NOT NULL, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_a6f16e997572d1bc5baef2b86ff" UNIQUE ("role"), CONSTRAINT "PK_cf400c2dc2520573deb3a8d4569" PRIMARY KEY ("user_id"))`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "user_table"`);
    }
}
exports.Init1774592013887 = Init1774592013887;
//# sourceMappingURL=1774592013887-init.js.map