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
exports.EnrollmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const enrolle_entity_1 = require("./enrolle.entity");
const student_entity_1 = require("../student/student.entity");
const course_entity_1 = require("../course/course.entity");
let EnrollmentService = class EnrollmentService {
    enrollRepo;
    studentRepo;
    courseRepo;
    constructor(enrollRepo, studentRepo, courseRepo) {
        this.enrollRepo = enrollRepo;
        this.studentRepo = studentRepo;
        this.courseRepo = courseRepo;
    }
    async create(dto) {
        const student = await this.studentRepo.findOneBy({ id: dto.studentId });
        if (!student)
            throw new common_1.NotFoundException('Student not found');
        const course = await this.courseRepo.findOneBy({ courseId: dto.courseId });
        if (!course)
            throw new common_1.NotFoundException('Course not found');
        const enrollment = this.enrollRepo.create({
            student,
            course,
            status: dto.status,
        });
        return this.enrollRepo.save(enrollment);
    }
    async findAll() {
        const enrolle = await this.enrollRepo.find({
            relations: ['student', 'course'],
        });
        return enrolle;
    }
    async findOne(id) {
        const enroll = await this.enrollRepo.findOne({
            where: { enrollId: id },
            relations: ['student', 'course'],
        });
        if (!enroll)
            throw new common_1.NotFoundException('Enrollment not found');
        return enroll;
    }
    async update(id, dto) {
        const enroll = await this.findOne(id);
        if (dto.studentId) {
            const student = await this.studentRepo.findOneBy({ id: dto.studentId });
            if (!student)
                throw new common_1.NotFoundException('Student not found');
            enroll.student = student;
        }
        if (dto.courseId) {
            const course = await this.courseRepo.findOneBy({ courseId: dto.courseId });
            if (!course)
                throw new common_1.NotFoundException('Course not found');
            enroll.course = course;
        }
        if (dto.status) {
            enroll.status = dto.status;
        }
        try {
            return this.enrollRepo.save(enroll);
        }
        catch (error) {
            throw new common_1.BadRequestException("Failed to update Enrollement");
        }
    }
    async updatePartial(id, dto) {
        const enroll = await this.findOne(id);
        if (dto.studentId) {
            const student = await this.studentRepo.findOneBy({ id: dto.studentId });
            if (!student)
                throw new common_1.NotFoundException("Student not found");
            enroll.student = student;
        }
        if (dto.courseId) {
            const course = await this.courseRepo.findOneBy({ courseId: dto.courseId });
            if (!course)
                throw new common_1.NotFoundException("Course not found");
            enroll.course = course;
        }
        if (dto.status) {
            enroll.status = dto.status;
        }
        await this.enrollRepo.save(enroll);
        return { message: "Enrollment Updated Successfully" };
    }
    async remove(id) {
        const enroll = await this.findOne(id);
        await this.enrollRepo.remove(enroll);
        return { message: "Enrollment Deleted Successfully" };
    }
};
exports.EnrollmentService = EnrollmentService;
exports.EnrollmentService = EnrollmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(enrolle_entity_1.Enrollment)),
    __param(1, (0, typeorm_2.InjectRepository)(student_entity_1.Student)),
    __param(2, (0, typeorm_2.InjectRepository)(course_entity_1.Course)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        typeorm_1.Repository])
], EnrollmentService);
//# sourceMappingURL=enrolle.service.js.map