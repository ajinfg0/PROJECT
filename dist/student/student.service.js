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
exports.StudentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const student_entity_1 = require("./student.entity");
let StudentService = class StudentService {
    studentRepo;
    constructor(studentRepo) {
        this.studentRepo = studentRepo;
    }
    async create(dto) {
        const year = new Date().getFullYear();
        const lastStudent = await this.studentRepo.findOne({
            where: { studentId: (0, typeorm_1.Like)(`STU-${year}-%`) },
            order: { studentId: 'DESC' },
        });
        let seq = 1;
        if (lastStudent) {
            const lastSeq = parseInt(lastStudent.studentId.split('-')[2], 10);
            seq = lastSeq + 1;
        }
        const studentId = `STU-${year}-${seq.toString().padStart(3, '0')}`;
        const student = this.studentRepo.create({
            ...dto,
            studentId,
        });
        const result = await this.studentRepo.save(student);
        return result;
    }
    async findAll() {
        const student = await this.studentRepo.find();
        return student;
    }
    async findOne(id) {
        const student = await this.studentRepo.findOne({
            where: { id },
            relations: ["addresses", "enrollments"]
        });
        if (!student)
            throw new common_1.NotFoundException('Student not found');
        return student;
    }
    async update(id, dto) {
        const student = await this.findOne(id);
        if (!dto || Object.keys(dto).length === 0) {
            throw new common_1.BadRequestException("Update data cannot be empty");
        }
        Object.assign(student, dto);
        const result = await this.studentRepo.save(student);
        return result;
    }
    async updatePartial(id, dto) {
        const result = await this.studentRepo.update(id, dto);
        if (result.affected === 0) {
            throw new common_1.NotFoundException("Student not found");
        }
        return result;
    }
    async remove(id) {
        const student = await this.findOne(id);
        const result = await this.studentRepo.delete(student);
        if (result.affected === 0) {
            throw new common_1.NotFoundException("Student Not Found to Delete");
        }
        return { message: "Student Deleted Successfully" };
    }
};
exports.StudentService = StudentService;
exports.StudentService = StudentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(student_entity_1.Student)),
    __metadata("design:paramtypes", [typeorm_1.Repository])
], StudentService);
//# sourceMappingURL=student.service.js.map