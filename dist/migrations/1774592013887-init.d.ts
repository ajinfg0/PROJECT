import { MigrationInterface, QueryRunner } from "typeorm";
export declare class Init1774592013887 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
