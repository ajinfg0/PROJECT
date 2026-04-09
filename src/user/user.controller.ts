import { Controller, Post, Get, Put, Delete, Patch, Param, Body,ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './user dto/create-user.dto';
import { UpdateUserDto } from './user dto/update-user.dto';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) { }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }

  @Get()
  async findAll() {
    return await this.userService.findAll();
  }


  @Get(':id')
  async findOne(@Param('id',ParseIntPipe) id: number) {
    return await this.userService.findOne(id);
  }


  @Put(':id')
  async update(@Param('id',ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return await this.userService.update(id, updateUserDto);
  }


  @Patch(':id')
  async partialUpdate(@Param('id',ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return await this.userService.update(id, updateUserDto);
  }


  @Delete(':id')
  async remove(@Param('id',ParseIntPipe) id: number) {
    return await this.userService.remove(id);
  }
}