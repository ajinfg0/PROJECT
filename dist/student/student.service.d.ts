import { Repository } from 'typeorm';
import { Student } from './student.entity';
import { CreateStudentDto } from './student dto/create.student.dto';
import { UpdateStudentDto } from './student dto/update.student.dto';
export declare class StudentService {
    private studentRepo;
    constructor(studentRepo: Repository<Student>);
    create(dto: CreateStudentDto): Promise<Student>;
    findAll(): Promise<Student[]>;
    findOne(id: number): Promise<Student>;
    update(id: number, dto: UpdateStudentDto): Promise<Student>;
    updatePartial(id: number, dto: Partial<UpdateStudentDto>): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
