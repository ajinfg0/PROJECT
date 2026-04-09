import { Repository } from 'typeorm';
import { Fees } from './fees.entity';
import { Enrollment } from '../enrolle/enrolle.entity';
import { CreateFeesDto } from './fees dto/create-fees.dto';
import { UpdateFeesDto } from './fees dto/update-fees.dto';
export declare class FeesService {
    private feesRepo;
    private enrollRepo;
    constructor(feesRepo: Repository<Fees>, enrollRepo: Repository<Enrollment>);
    private generateFeesId;
    create(dto: CreateFeesDto): Promise<Fees>;
    findAll(): Promise<Fees[]>;
    findOne(id: number): Promise<Fees>;
    update(id: number, dto: UpdateFeesDto): Promise<Fees>;
    updatePartial(id: number, dto: Partial<UpdateFeesDto>): Promise<{
        message: string;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
