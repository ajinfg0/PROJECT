import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import {UserController} from './user/user.controller';
import {UserService} from './user/user.service';
import {TypeOrmModule} from '@nestjs/typeorm';
import {User} from './user/user.entity';
import {StudentController} from './student/student.controller';
import {StudentService} from './student/student.service';
import {Student} from './student/student.entity';
import { Course } from './course/course.entity';
import { CourseController } from './course/course.controller';
import { CourseService } from './course/course.service';
import { Enrollment } from './enrolle/enrolle.entity';
import { EnrollmentController } from './enrolle/enrolle.controller';
import { EnrollmentService } from './enrolle/enrolle.service';
import { Fees } from './fees/fees.entity';
import { FeesController } from './fees/fees.contoller';
import { FeesService } from './fees/fees.service';
import { Address } from './address/address.entity';
import { AddressController } from './address/address.controller';
import {AddressService} from './address/address.service';



@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  
  }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,  
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User,Student,Course,Enrollment,Fees,Address],
      synchronize: true, // for development only
    }),
  TypeOrmModule.forFeature([User]),
  TypeOrmModule.forFeature([Student]),
  TypeOrmModule.forFeature([Course]),
  TypeOrmModule.forFeature([Enrollment]),
  TypeOrmModule.forFeature([Fees]),
  TypeOrmModule.forFeature([Address]),
],

  controllers: [AppController,UserController,StudentController,CourseController,EnrollmentController,FeesController,AddressController],
  providers: [AppService,UserService,StudentService,CourseService,EnrollmentService,FeesService,AddressService],
})
export class AppModule {}
