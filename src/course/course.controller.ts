import { Controller, Get, Post, Body, Param, Put, Patch, Delete,ParseIntPipe } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './course dto/create-course.dto';
import {UpdateCourseDto} from './course dto/update-course.dto'

@Controller('courses') //  ROOT PATH
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  //  CREATE
  @Post()
  create(@Body() dto: CreateCourseDto) {
    return this.courseService.create(dto);
  }

  // GET ALL
  @Get()
  findAll() {
    return this.courseService.findAll();
  }

  //  GET ONE
  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.courseService.findOne(id);
  }

  //  FULL UPDATE
  @Put(':id')
  update(@Param('id',ParseIntPipe) id: number, @Body() dto: UpdateCourseDto) {
    return this.courseService.update(id, dto);
  }

  //  PARTIAL UPDATE
  @Patch(':id')
  partialUpdate(@Param('id',ParseIntPipe) id: number, @Body() dto: UpdateCourseDto) {
    return this.courseService.update(id, dto);
  }

  //  DELETE
  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.courseService.remove(id);
  }
}