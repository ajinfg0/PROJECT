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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Fees = void 0;
const typeorm_1 = require("typeorm");
const enrolle_entity_1 = require("../enrolle/enrolle.entity");
let Fees = class Fees {
    feesId;
    enrollment;
    amountPaid;
    paymentDate;
    paymentMode;
    transactionId;
    paymentStatus;
};
exports.Fees = Fees;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Fees.prototype, "feesId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => enrolle_entity_1.Enrollment, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'enroll_id' }),
    __metadata("design:type", enrolle_entity_1.Enrollment)
], Fees.prototype, "enrollment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], Fees.prototype, "amountPaid", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    }),
    __metadata("design:type", Date)
], Fees.prototype, "paymentDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Fees.prototype, "paymentMode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true, unique: true }),
    __metadata("design:type", String)
], Fees.prototype, "transactionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Fees.prototype, "paymentStatus", void 0);
exports.Fees = Fees = __decorate([
    (0, typeorm_1.Entity)('fees')
], Fees);
//# sourceMappingURL=fees.entity.js.map