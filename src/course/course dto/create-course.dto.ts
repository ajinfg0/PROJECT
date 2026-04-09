import { IsString,IsNumber,IsNotEmpty,IsEnum } from "class-validator";
import {Type} from 'class-transformer';

export class CreateCourseDto {
  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  courseName: string;

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  duration: number;

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  totalFee: number;
   
  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  description: string;
 
  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  @IsEnum(['Active', 'Inactive', 'Pending'])  
  status: string;
  
  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  @IsEnum(['CAD', 'JAVA', 'DOTNET', 'MERN','JAVASCRIPT','HTML'])
  prefix: string;   
}