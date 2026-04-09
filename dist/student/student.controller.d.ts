import { StudentService } from './student.service';
import { CreateStudentDto } from './student dto/create.student.dto';
import { UpdateStudentDto } from './student dto/update.student.dto';
export declare class StudentController {
    private readonly studentService;
    constructor(studentService: StudentService);
    create(dto: CreateStudentDto): Promise<import("./student.entity").Student>;
    findAll(): Promise<import("./student.entity").Student[]>;
    findOne(id: number): Promise<import("./student.entity").Student>;
    update(id: number, dto: UpdateStudentDto): Promise<import("./student.entity").Student>;
    partialUpdate(id: number, dto: UpdateStudentDto): Promise<import("./student.entity").Student>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
