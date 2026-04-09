import { Injectable, NotFoundException,BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Fees } from './fees.entity';
import { Enrollment } from '../enrolle/enrolle.entity';
import { CreateFeesDto } from './fees dto/create-fees.dto';
import { UpdateFeesDto } from './fees dto/update-fees.dto';

@Injectable()
export class FeesService {
  constructor(
    @InjectRepository(Fees)
    private feesRepo: Repository<Fees>,

    @InjectRepository(Enrollment)
    private enrollRepo: Repository<Enrollment>,
  ) {}

  // Generate Fees ID (1001, 1002...)
  private async generateFeesId(): Promise<number> {
    const last = await this.feesRepo.find({
      order: { feesId: 'DESC' },
      take: 1,
    });

    if (last.length === 0) return 1001;

    return last[0].feesId + 1;
  }

  //  CREATE
  async create(dto: CreateFeesDto): Promise<Fees> {
    const enrollment = await this.enrollRepo.findOneBy({
      enrollId: dto.enrollId,
    });

    if (!enrollment) throw new NotFoundException('Enrollment not found');

    const feesId = await this.generateFeesId();

    const fees = this.feesRepo.create({
      feesId,
      enrollment,
      amountPaid: dto.amountPaid,
      paymentMode: dto.paymentMode,
      transactionId: dto.transactionId,
      paymentStatus: dto.paymentStatus,
    });

    return this.feesRepo.save(fees);
  }

  //  GET ALL
  findAll(): Promise<Fees[]> {
    return this.feesRepo.find({
      relations: ['enrollment'],
    });
  }

  //  GET ONE
  async findOne(id: number): Promise<Fees> {
    const fees = await this.feesRepo.findOne({
      where: { feesId: id },
      relations: ['enrollment'],
    });

    if (!fees) throw new NotFoundException('Fees not found');
    return fees;
  }

  //  UPDATE
  async update(id: number, dto: UpdateFeesDto): Promise<Fees> {
    const fees = await this.findOne(id);

    if (dto.enrollId) {
      const enrollment = await this.enrollRepo.findOneBy({
        enrollId: dto.enrollId,
      });
      if (!enrollment) throw new NotFoundException('Enrollment not found');
      fees.enrollment = enrollment;
    }

    Object.assign(fees, dto);
    try{
      return this.feesRepo.save(fees);
    }catch(error){
      throw new BadRequestException(error.message);
    }
  }

 //PARTIAL UPDATE
async updatePartial(id: number, dto: Partial<UpdateFeesDto>): Promise<{message:string}> {
      const fees = await this.findOne(id);
      
    if (dto.enrollId) {
      const enrollment = await this.enrollRepo.findOneBy({
        enrollId: dto.enrollId,
      });
      if (!enrollment) throw new NotFoundException('Enrollment not found');
      fees.enrollment = enrollment;
    }
    const {enrollId,...rest} = dto;
    Object.assign(fees, rest);
    try{
      await this.feesRepo.save(fees);
    }catch(error){
      throw new BadRequestException(error.message);
    }
  return {message:"Fees Updated Successfully"};
}

  //  DELETE
  async remove(id: number): Promise<{message:string}> {
    const fees = await this.findOne(id);
    await this.feesRepo.remove(fees);
    return {message:"Fees Deleted Successfully"}
  }
}