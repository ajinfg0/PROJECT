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
exports.CourseService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const course_entity_1 = require("./course.entity");
let CourseService = class CourseService {
    courseRepo;
    constructor(courseRepo) {
        this.courseRepo = courseRepo;
    }
    async generateCourseCode(prefix) {
        const upperPrefix = prefix.toUpperCase();
        const lastCourse = await this.courseRepo.findOne({
            where: { courseCode: (0, typeorm_1.Like)(`${upperPrefix}-%`) },
            order: { courseCode: 'DESC' },
        });
        let seq = 1;
        if (lastCourse) {
            const lastSeq = parseInt(lastCourse.courseCode.split('-')[1], 10);
            seq = lastSeq + 1;
        }
        return `${upperPrefix}-${seq.toString().padStart(2, '0')}`;
    }
    async create(dto) {
        const course = this.courseRepo.create({
            ...dto,
        });
        const savedCourse = await this.courseRepo.save(course);
        const prefix = dto.prefix.toUpperCase();
        savedCourse.courseCode = `${prefix}-${savedCourse.courseId
            .toString()
            .padStart(2, '0')}`;
        return this.courseRepo.save(savedCourse);
    }
    findAll() {
        return this.courseRepo.find();
    }
    async findOne(id) {
        const course = await this.courseRepo.findOneBy({ courseId: id });
        if (!course)
            throw new common_1.NotFoundException('Course not found');
        return course;
    }
    async update(id, dto) {
        const course = await this.findOne(id);
        Object.assign(course, dto);
        return this.courseRepo.save(course);
    }
    async updatePartial(id, dto) {
        const course = await this.courseRepo.update({ courseId: id }, dto);
        if (course.affected === 0) {
            throw new common_1.NotFoundException("Course not found");
        }
        return { message: "Course Updated Successfully" };
    }
    async remove(id) {
        const course = await this.findOne(id);
        await this.courseRepo.remove(course);
        return { message: "Course Deleted Successfully" };
    }
};
exports.CourseService = CourseService;
exports.CourseService = CourseService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(course_entity_1.Course)),
    __metadata("design:paramtypes", [typeorm_1.Repository])
], CourseService);
//# sourceMappingURL=course.service.js.map