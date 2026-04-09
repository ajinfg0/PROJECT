import { EnrollmentService } from './enrolle.service';
import { CreateEnrollmentDto } from './enrolle dto/create-enrolle.dto';
import { UpdateEnrollmentDto } from './enrolle dto/update-enrolle.dto';
export declare class EnrollmentController {
    private readonly enrollementService;
    constructor(enrollementService: EnrollmentService);
    create(dto: CreateEnrollmentDto): Promise<import("./enrolle.entity").Enrollment>;
    findAll(): Promise<import("./enrolle.entity").Enrollment[]>;
    findOne(id: number): Promise<import("./enrolle.entity").Enrollment>;
    update(id: number, dto: UpdateEnrollmentDto): Promise<import("./enrolle.entity").Enrollment>;
    partialUpdate(id: number, dto: UpdateEnrollmentDto): Promise<import("./enrolle.entity").Enrollment>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
