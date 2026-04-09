import { MigrationInterface, QueryRunner } from "typeorm";
export declare class Init1774610614215 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
