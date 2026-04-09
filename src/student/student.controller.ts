import { Controller, Get, Post, Body, Param, Put, Delete, Patch, UseInterceptors, UploadedFile,ParseIntPipe } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './student dto/create.student.dto';
import { UpdateStudentDto } from './student dto/update.student.dto';


@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) { }

  @Post()
  create(@Body() dto: CreateStudentDto) {
    return this.studentService.create(dto);
  }

  @Get()
  findAll() {
    return this.studentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    // console.log(typeof id);
    return this.studentService.findOne(id);
  } 

  @Put(':id')
  update(@Param('id',ParseIntPipe) id: number, @Body() dto: UpdateStudentDto) {
    return this.studentService.update(id, dto);
  }

  @Patch(':id')
  partialUpdate(@Param('id',ParseIntPipe) id: number,@Body() dto: UpdateStudentDto) {
    return this.studentService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.studentService.remove(id);
  }
}