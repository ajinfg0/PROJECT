"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Init1774627455199 = void 0;
class Init1774627455199 {
    name = 'Init1774627455199';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "enrollments" ("enrollId" BIGSERIAL NOT NULL, "enrollDate" TIMESTAMP NOT NULL DEFAULT now(), "status" text NOT NULL, "student_id" integer NOT NULL, "course_id" bigint NOT NULL, CONSTRAINT "PK_a22f62989531d45279bf183046d" PRIMARY KEY ("enrollId"))`);
        await queryRunner.query(`ALTER TABLE "enrollments" ADD CONSTRAINT "FK_307813fe255896d6ebf3e6cd55c" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "enrollments" ADD CONSTRAINT "FK_b79d0bf01779fdf9cfb6b092af3" FOREIGN KEY ("course_id") REFERENCES "courses"("courseId") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "enrollments" DROP CONSTRAINT "FK_b79d0bf01779fdf9cfb6b092af3"`);
        await queryRunner.query(`ALTER TABLE "enrollments" DROP CONSTRAINT "FK_307813fe255896d6ebf3e6cd55c"`);
        await queryRunner.query(`DROP TABLE "enrollments"`);
    }
}
exports.Init1774627455199 = Init1774627455199;
//# sourceMappingURL=1774627455199-init.js.map