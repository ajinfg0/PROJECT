import { AddressService } from './address.service';
import { CreateAddressDto } from './address dto/create-address.dto';
import { UpdateAddressDto } from './address dto/update-address.dto';
export declare class AddressController {
    private readonly addressService;
    constructor(addressService: AddressService);
    create(dto: CreateAddressDto): Promise<import("./address.entity").Address>;
    findAll(): Promise<import("./address.entity").Address[]>;
    findOne(id: number): Promise<import("./address.entity").Address>;
    update(id: number, dto: UpdateAddressDto): Promise<import("./address.entity").Address>;
    partialUpdate(id: number, dto: UpdateAddressDto): Promise<import("./address.entity").Address>;
    remove(id: number): Promise<void>;
}
