import {Controller,Post,Get,Param,Body,Put,Delete,Patch,ParseIntPipe} from '@nestjs/common';
import { FeesService } from './fees.service';
import { CreateFeesDto } from './fees dto/create-fees.dto';
import { UpdateFeesDto } from './fees dto/update-fees.dto';

@Controller('fees')
export class FeesController {
  constructor(private readonly feesService: FeesService) {}

  @Post()
  create(@Body() dto: CreateFeesDto) {
    return this.feesService.create(dto);
  }

  @Get()
  findAll() {
    return this.feesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.feesService.findOne(id);
  }

  @Put(':id')
  update(@Param('id',ParseIntPipe) id: number, @Body() dto: UpdateFeesDto) {
    return this.feesService.update(id, dto);
  }

    @Patch(':id')
  partialUpdate( @Param('id',ParseIntPipe) id: number, @Body() dto: UpdateFeesDto) {
    return this.feesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.feesService.remove(id);
  }
}