import 'reflect-metadata';
import { DataSource} from 'typeorm';
import {User} from './user/user.entity';
import * as dotenv from 'dotenv';
import { Student } from './student/student.entity';
import { Course } from './course/course.entity';
import { Enrollment } from './enrolle/enrolle.entity';
import { Fees } from './fees/fees.entity';
import { Address } from './address/address.entity';

dotenv.config();

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: [User,Student,Course,Enrollment,Fees,Address],
    migrations: ['src/migrations/*.ts'],
    synchronize: false
});


