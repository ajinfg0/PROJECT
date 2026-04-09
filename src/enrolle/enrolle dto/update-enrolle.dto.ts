import { PartialType } from '@nestjs/mapped-types';
import { CreateEnrollmentDto } from './create-enrolle.dto';

export class UpdateEnrollmentDto extends PartialType(CreateEnrollmentDto) {}