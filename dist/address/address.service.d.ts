import { Repository } from 'typeorm';
import { Address } from './address.entity';
import { Student } from '../student/student.entity';
import { CreateAddressDto } from './address dto/create-address.dto';
import { UpdateAddressDto } from './address dto/update-address.dto';
export declare class AddressService {
    private addressRepo;
    private studentRepo;
    constructor(addressRepo: Repository<Address>, studentRepo: Repository<Student>);
    create(dto: CreateAddressDto): Promise<Address>;
    findAll(): Promise<Address[]>;
    findOne(id: number): Promise<Address>;
    update(id: number, dto: UpdateAddressDto): Promise<Address>;
    updatePartial(id: number, dto: Partial<UpdateAddressDto>): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
