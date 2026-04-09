import { MigrationInterface, QueryRunner } from "typeorm";
export declare class Init1774627455199 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
