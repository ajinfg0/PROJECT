import {Controller,Post,Get,Param,Body,Put,Delete,Patch,ParseIntPipe} from '@nestjs/common';
import { AddressService } from './address.service';
import { CreateAddressDto } from './address dto/create-address.dto';
import { UpdateAddressDto } from './address dto/update-address.dto';

@Controller('addresses')
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post()
  create(@Body() dto: CreateAddressDto) {
    return this.addressService.create(dto);
  }

  @Get()
  findAll() {
    return this.addressService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.addressService.findOne(id);
  }

  @Put(':id')
  update(@Param('id',ParseIntPipe) id: number, @Body() dto: UpdateAddressDto) {
    return this.addressService.update(+id, dto);
  }

    @Patch(':id')
  partialUpdate(
    @Param('id',ParseIntPipe) id: number,
    @Body() dto: UpdateAddressDto,
  ) {
    return this.addressService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.addressService.remove(id);
  }
}