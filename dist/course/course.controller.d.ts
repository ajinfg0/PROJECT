import { CourseService } from './course.service';
import { CreateCourseDto } from './course dto/create-course.dto';
import { UpdateCourseDto } from './course dto/update-course.dto';
export declare class CourseController {
    private readonly courseService;
    constructor(courseService: CourseService);
    create(dto: CreateCourseDto): Promise<import("./course.entity").Course>;
    findAll(): Promise<import("./course.entity").Course[]>;
    findOne(id: number): Promise<import("./course.entity").Course>;
    update(id: number, dto: UpdateCourseDto): Promise<import("./course.entity").Course>;
    partialUpdate(id: number, dto: UpdateCourseDto): Promise<import("./course.entity").Course>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
