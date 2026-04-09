import { IsString,IsNumber,IsEnum,IsNotEmpty,Matches } from "class-validator";
import { Type } from "class-transformer";


export class CreateAddressDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  @IsEnum(['PERMENENT', 'TEMPORARY','CORRESPONDENCE','OTHER'])
  addressType: string;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  street: string;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  city: string;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  state: string;

  @Type(() => String)
  @IsString()
  @Matches(/^[0-9]{6}$/, { message: 'Pincode must be 6 digits' })// / ... / This is a regular expression (regex)
  @IsNotEmpty()
  pincode: string;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  country: string;
}