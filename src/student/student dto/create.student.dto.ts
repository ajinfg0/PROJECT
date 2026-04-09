import { IsString, IsDate, IsNotEmpty, IsEmail, IsPhoneNumber, IsEnum, IsDateString, Min, Max,  IsInt, IsNumber,Matches  } from 'class-validator';
import {Type} from 'class-transformer';

export class CreateStudentDto {
  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  studentName: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(120)
  @IsNotEmpty()
  age: number;

  @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
  DOB: Date;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  @IsEnum(['Male', 'Female', 'Other'])
  gender: string;
  
  @Type(() => String)
  @IsString()
  @Matches(/^[0-9]{10}$/,{message:'Phone Number Must Be 10 Digits '})// / ... / This is a regular expression (regex)
  @IsNotEmpty()
  @IsPhoneNumber('IN')
  phone: string;
  
  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;
 
  @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
  admissionDate: Date;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  photo: string;
  
}   

