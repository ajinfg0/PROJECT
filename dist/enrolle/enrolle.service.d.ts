import { Repository } from 'typeorm';
import { Enrollment } from './enrolle.entity';
import { Student } from '../student/student.entity';
import { Course } from '../course/course.entity';
import { CreateEnrollmentDto } from './enrolle dto/create-enrolle.dto';
import { UpdateEnrollmentDto } from './enrolle dto/update-enrolle.dto';
export declare class EnrollmentService {
    private enrollRepo;
    private studentRepo;
    private courseRepo;
    constructor(enrollRepo: Repository<Enrollment>, studentRepo: Repository<Student>, courseRepo: Repository<Course>);
    create(dto: CreateEnrollmentDto): Promise<Enrollment>;
    findAll(): Promise<Enrollment[]>;
    findOne(id: number): Promise<Enrollment>;
    update(id: number, dto: UpdateEnrollmentDto): Promise<Enrollment>;
    updatePartial(id: number, dto: Partial<UpdateEnrollmentDto>): Promise<{
        message: string;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
