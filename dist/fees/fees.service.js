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
exports.FeesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const fees_entity_1 = require("./fees.entity");
const enrolle_entity_1 = require("../enrolle/enrolle.entity");
let FeesService = class FeesService {
    feesRepo;
    enrollRepo;
    constructor(feesRepo, enrollRepo) {
        this.feesRepo = feesRepo;
        this.enrollRepo = enrollRepo;
    }
    async generateFeesId() {
        const last = await this.feesRepo.find({
            order: { feesId: 'DESC' },
            take: 1,
        });
        if (last.length === 0)
            return 1001;
        return last[0].feesId + 1;
    }
    async create(dto) {
        const enrollment = await this.enrollRepo.findOneBy({
            enrollId: dto.enrollId,
        });
        if (!enrollment)
            throw new common_1.NotFoundException('Enrollment not found');
        const feesId = await this.generateFeesId();
        const fees = this.feesRepo.create({
            feesId,
            enrollment,
            amountPaid: dto.amountPaid,
            paymentMode: dto.paymentMode,
            transactionId: dto.transactionId,
            paymentStatus: dto.paymentStatus,
        });
        return this.feesRepo.save(fees);
    }
    findAll() {
        return this.feesRepo.find({
            relations: ['enrollment'],
        });
    }
    async findOne(id) {
        const fees = await this.feesRepo.findOne({
            where: { feesId: id },
            relations: ['enrollment'],
        });
        if (!fees)
            throw new common_1.NotFoundException('Fees not found');
        return fees;
    }
    async update(id, dto) {
        const fees = await this.findOne(id);
        if (dto.enrollId) {
            const enrollment = await this.enrollRepo.findOneBy({
                enrollId: dto.enrollId,
            });
            if (!enrollment)
                throw new common_1.NotFoundException('Enrollment not found');
            fees.enrollment = enrollment;
        }
        Object.assign(fees, dto);
        try {
            return this.feesRepo.save(fees);
        }
        catch (error) {
            throw new common_1.BadRequestException(error.message);
        }
    }
    async updatePartial(id, dto) {
        const fees = await this.findOne(id);
        if (dto.enrollId) {
            const enrollment = await this.enrollRepo.findOneBy({
                enrollId: dto.enrollId,
            });
            if (!enrollment)
                throw new common_1.NotFoundException('Enrollment not found');
            fees.enrollment = enrollment;
        }
        const { enrollId, ...rest } = dto;
        Object.assign(fees, rest);
        try {
            await this.feesRepo.save(fees);
        }
        catch (error) {
            throw new common_1.BadRequestException(error.message);
        }
        return { message: "Fees Updated Successfully" };
    }
    async remove(id) {
        const fees = await this.findOne(id);
        await this.feesRepo.remove(fees);
        return { message: "Fees Deleted Successfully" };
    }
};
exports.FeesService = FeesService;
exports.FeesService = FeesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(fees_entity_1.Fees)),
    __param(1, (0, typeorm_2.InjectRepository)(enrolle_entity_1.Enrollment)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository])
], FeesService);
//# sourceMappingURL=fees.service.js.map