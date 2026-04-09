import { IsString, IsNumber, IsEnum, IsNotEmpty, IsOptional, ValidateIf, IsIn, Min, Max } from "class-validator";
import { Type } from 'class-transformer';

//IsIn- Restriction Values(Value check)
//Min- Minimum Value check
//Max- Maximum Value check

export class CreateFeesDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  enrollId: number;

  @Type(() => Number)
  @IsNumber()//Type check
  @Min(1000)//Value check
  @Max(5000)//Value check
  @IsNotEmpty()
  amountPaid: number;


  @IsString()
  @IsNotEmpty()
  @IsEnum(['CASH', 'UPI', 'CARD', 'BANK_TRANSFER', 'CHEQUE'])
  paymentMode: string;

  @Type(() => String)
  //Conditional check
  @ValidateIf((obj) => obj.paymentMode === 'UPI' || obj.paymentMode === 'BANK_TRANSFER' || obj.paymentMode === 'CHEQUE' || obj.paymentMode === 'CARD')
  @IsString()
  @IsNotEmpty()
  transactionId?: string;


  @IsString()
  @IsNotEmpty()
  @IsEnum(['PAID', 'PARTIAL', 'UNPAID'])
  paymentStatus: string;
} 