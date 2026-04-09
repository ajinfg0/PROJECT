import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { CreateCourseDto } from './course dto/create-course.dto';
import { UpdateCourseDto } from './course dto/update-course.dto';
export declare class CourseService {
    private courseRepo;
    constructor(courseRepo: Repository<Course>);
    private generateCourseCode;
    create(dto: CreateCourseDto): Promise<Course>;
    findAll(): Promise<Course[]>;
    findOne(id: number): Promise<Course>;
    update(id: number, dto: UpdateCourseDto): Promise<Course>;
    updatePartial(id: number, dto: Partial<UpdateCourseDto>): Promise<{
        message: string;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
