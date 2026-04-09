import { FeesService } from './fees.service';
import { CreateFeesDto } from './fees dto/create-fees.dto';
import { UpdateFeesDto } from './fees dto/update-fees.dto';
export declare class FeesController {
    private readonly feesService;
    constructor(feesService: FeesService);
    create(dto: CreateFeesDto): Promise<import("./fees.entity").Fees>;
    findAll(): Promise<import("./fees.entity").Fees[]>;
    findOne(id: number): Promise<import("./fees.entity").Fees>;
    update(id: number, dto: UpdateFeesDto): Promise<import("./fees.entity").Fees>;
    partialUpdate(id: number, dto: UpdateFeesDto): Promise<import("./fees.entity").Fees>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
