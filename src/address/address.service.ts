import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Address } from './address.entity';
import { Student } from '../student/student.entity';
import { CreateAddressDto } from './address dto/create-address.dto';
import { UpdateAddressDto } from './address dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(
    @InjectRepository(Address)
    private addressRepo: Repository<Address>,

    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ) {}

  //  CREATE
  async create(dto: CreateAddressDto): Promise<Address> {
    const student = await this.studentRepo.findOneBy({
      id: dto.studentId,
    });

    if (!student) throw new NotFoundException('Student not found');

    const address = this.addressRepo.create({
      ...dto,
      student,
    });

    return this.addressRepo.save(address);
  }

  //  GET ALL
  findAll(): Promise<Address[]> {
    return this.addressRepo.find({
      relations: ['student'],
    });
  }

  //  GET ONE
  async findOne(id: number): Promise<Address> {
    const address = await this.addressRepo.findOne({
      where: { addressId: id },
      relations: ['student'],
    });

    if (!address) throw new NotFoundException('Address not found');
    return address;
  }

  //  UPDATE
  async update(id: number, dto: UpdateAddressDto): Promise<Address> {
    const address = await this.findOne(id);

    if (dto.studentId) {
      const student = await this.studentRepo.findOneBy({
        id: dto.studentId,
      });
      if (!student) throw new NotFoundException('Student not found');
      address.student = student;
    }

    Object.assign(address, dto);

    return this.addressRepo.save(address);
  }

  //PARTIAL UPDATE
  updatePartial(id: number, dto: Partial<UpdateAddressDto>) {
  return this.addressRepo.update(id, dto);
}

  //  DELETE
  async remove(id: number): Promise<void> {
    const address = await this.findOne(id);
    await this.addressRepo.remove(address);
  }
}

