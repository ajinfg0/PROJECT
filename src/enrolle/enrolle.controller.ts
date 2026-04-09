import {Controller,Post,Get,Param,Body,Put,Delete,Patch,ParseIntPipe} from '@nestjs/common';
import { EnrollmentService } from './enrolle.service';
import { CreateEnrollmentDto } from './enrolle dto/create-enrolle.dto';
import { UpdateEnrollmentDto } from './enrolle dto/update-enrolle.dto';

@Controller('enrollments')
export class EnrollmentController {
  constructor(private readonly enrollementService: EnrollmentService) {}

  @Post()
  create(@Body() dto: CreateEnrollmentDto) {
    return this.enrollementService.create(dto);
  }

  @Get()
  findAll() {
    return this.enrollementService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.enrollementService.findOne(id);
  }

  @Put(':id')
  update(@Param('id',ParseIntPipe) id: number, @Body() dto: UpdateEnrollmentDto) {
    return this.enrollementService.update(id, dto);
  }

  @Patch(':id')
partialUpdate(
  @Param('id',ParseIntPipe) id: number,
  @Body() dto: UpdateEnrollmentDto,
) {
  return this.enrollementService.update(id, dto);
}

  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.enrollementService.remove(id);
  }
}