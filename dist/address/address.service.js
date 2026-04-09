"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const address_entity_1 = require("./address.entity");
const student_entity_1 = require("../student/student.entity");
let AddressService = class AddressService {
    addressRepo;
    studentRepo;
    constructor(addressRepo, studentRepo) {
        this.addressRepo = addressRepo;
        this.studentRepo = studentRepo;
    }
    async create(dto) {
        const student = await this.studentRepo.findOneBy({
            id: dto.studentId,
        });
        if (!student)
            throw new common_1.NotFoundException('Student not found');
        const address = this.addressRepo.create({
            ...dto,
            student,
        });
        return this.addressRepo.save(address);
    }
    findAll() {
        return this.addressRepo.find({
            relations: ['student'],
        });
    }
    async findOne(id) {
        const address = await this.addressRepo.findOne({
            where: { addressId: id },
            relations: ['student'],
        });
        if (!address)
            throw new common_1.NotFoundException('Address not found');
        return address;
    }
    async update(id, dto) {
        const address = await this.findOne(id);
        if (dto.studentId) {
            const student = await this.studentRepo.findOneBy({
                id: dto.studentId,
            });
            if (!student)
                throw new common_1.NotFoundException('Student not found');
            address.student = student;
        }
        Object.assign(address, dto);
        return this.addressRepo.save(address);
    }
    updatePartial(id, dto) {
        return this.addressRepo.update(id, dto);
    }
    async remove(id) {
        const address = await this.findOne(id);
        await this.addressRepo.remove(address);
    }
};
exports.AddressService = AddressService;
exports.AddressService = AddressService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(address_entity_1.Address)),
    __param(1, (0, typeorm_2.InjectRepository)(student_entity_1.Student)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository])
], AddressService);
//# sourceMappingURL=address.service.js.map