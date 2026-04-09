import { Injectable, NotFoundException,BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Enrollment } from './enrolle.entity';
import { Student } from '../student/student.entity';
import { Course } from '../course/course.entity';
import { CreateEnrollmentDto } from './enrolle dto/create-enrolle.dto';
import { UpdateEnrollmentDto } from './enrolle dto/update-enrolle.dto';


@Injectable()
export class EnrollmentService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollRepo: Repository<Enrollment>,

    @InjectRepository(Student)
    private studentRepo: Repository<Student>,

    @InjectRepository(Course)
    private courseRepo: Repository<Course>,
  ) {}

  //  CREATE
  async create(dto: CreateEnrollmentDto): Promise<Enrollment> {
    const student = await this.studentRepo.findOneBy({ id: dto.studentId });
    if (!student) throw new NotFoundException('Student not found');

    const course = await this.courseRepo.findOneBy({ courseId: dto.courseId });
    if (!course) throw new NotFoundException('Course not found');

    const enrollment = this.enrollRepo.create({
      student,
      course,
      status: dto.status,
    });

    return this.enrollRepo.save(enrollment);
  }

  //  GET ALL
  async findAll(): Promise<Enrollment[]> {
    const enrolle = await this.enrollRepo.find({
      relations: ['student', 'course'],
       });
      return enrolle;
  }

  //  GET ONE
  async findOne(id: number): Promise<Enrollment> {
    const enroll = await this.enrollRepo.findOne({
      where: { enrollId: id },
      relations: ['student', 'course'],
    });

    if (!enroll) throw new NotFoundException('Enrollment not found');
    return enroll;
  }

  //  UPDATE
  async update(id: number, dto: UpdateEnrollmentDto): Promise<Enrollment> {
    const enroll = await this.findOne(id);

    if (dto.studentId) {
      const student = await this.studentRepo.findOneBy({ id: dto.studentId });
      if (!student) throw new NotFoundException('Student not found');
      enroll.student = student;
    }

    if (dto.courseId) {
      const course = await this.courseRepo.findOneBy({ courseId: dto.courseId });
      if (!course) throw new NotFoundException('Course not found');
      enroll.course = course;
    }

    if (dto.status) {
      enroll.status = dto.status;
    }
    try{
       return this.enrollRepo.save(enroll);
    }catch(error){
      throw new BadRequestException("Failed to update Enrollement");
    }
    
  }

  //PARTIAL UPDATE
  async updatePartial(id: number, dto: Partial<UpdateEnrollmentDto>) {
  const enroll = await this.findOne(id);
  if(dto.studentId){
    const student = await this.studentRepo.findOneBy({id:dto.studentId});
    if(!student) throw new NotFoundException("Student not found");
    enroll.student = student;
  }
  if(dto.courseId){
    const course = await this.courseRepo.findOneBy({courseId:dto.courseId});
    if(!course) throw new NotFoundException("Course not found");
    enroll.course = course;
  }
  if(dto.status){
    enroll.status = dto.status;
  }
  await this.enrollRepo.save(enroll);
  return {message:"Enrollment Updated Successfully"};
}

  //  DELETE
  async remove(id: number): Promise<{message:string}> {
    const enroll = await this.findOne(id);
    await this.enrollRepo.remove(enroll);
    return {message:"Enrollment Deleted Successfully"};
  }
}