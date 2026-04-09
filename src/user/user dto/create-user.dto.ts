import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  user_name: string;

  @Type(() => String)
  @IsString()
  @IsNotEmpty()
  @IsEnum(['ADMIN', 'USER', 'MANAGER'])
  role: string;
}