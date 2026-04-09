import { IsString,IsNumber,IsNotEmpty,IsEnum } from "class-validator";
import {Type} from 'class-transformer';

export class CreateEnrollmentDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  studentId: number;
  
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  courseId: number;

 
  @IsString()
  @IsNotEmpty()
  @IsEnum(['Active','Inactive','Completed'])
  status: string;
}