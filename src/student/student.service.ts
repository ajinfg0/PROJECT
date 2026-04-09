import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './student.entity';
import { CreateStudentDto } from './student dto/create.student.dto';
import { UpdateStudentDto } from './student dto/update.student.dto';
import { Address } from 'src/address/address.entity';
import { Enrollment } from 'src/enrolle/enrolle.entity';
import { Course } from 'src/course/course.entity';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,


  ) { }

  //Post
  async create(dto: CreateStudentDto): Promise<Student> {


    const year = new Date().getFullYear();

    const lastStudent = await this.studentRepo.findOne({
      where: { studentId: Like(`STU-${year}-%`) },
      order: { studentId: 'DESC' },
    });

    let seq = 1;
    if (lastStudent) {
      const lastSeq = parseInt(lastStudent.studentId.split('-')[2], 10);
      seq = lastSeq + 1;
    }

    const studentId = `STU-${year}-${seq.toString().padStart(3, '0')}`;

    const student = this.studentRepo.create({
      ...dto,
      studentId,
    });

    const result = await this.studentRepo.save(student);

    return result;
  }

  //GET
  async findAll(): Promise<Student[]> {
    const student = await this.studentRepo.find();
    // if (student.length === 0) {
    //   throw new NotFoundException("Student not found");
    // }
    return student;
  }

  //GET ONE
  async findOne(id: number): Promise<Student> {
    const student = await this.studentRepo.findOne({
      where: { id },
      relations: ["addresses", "enrollments"]
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  //UPDATE
  async update(id: number, dto: UpdateStudentDto): Promise<Student> {
    const student = await this.findOne(id);
    if (!dto || Object.keys(dto).length === 0) {
      throw new BadRequestException("Update data cannot be empty");
    }
    Object.assign(student, dto);

    const result = await this.studentRepo.save(student);
    // if (!result) {
    //   throw new BadRequestException("Student not found");
    // }
    return result;
  }

  //PARTIAL UPDATE
  async updatePartial(id: number, dto: Partial<UpdateStudentDto>) {
    const result = await this.studentRepo.update(id, dto);
    if (result.affected === 0) {
      throw new NotFoundException("Student not found");
    }
    return result;
  }

  //DELETE
  async remove(id: number): Promise<{ message: string }> {
    const student = await this.findOne(id);
    // if (!student) {
    //   throw new NotFoundException("Student not found");
    // }
    //  const result = await this.studentRepo.delete(id);
    //  if(result.affected === 0){
    //   throw new BadRequestException("Student Not Found to Delete");
    //  }
    //  return {message:"Student Deleted Successfully"}
    // }
    const result = await this.studentRepo.delete(student);
    if (result.affected === 0) {
      throw new NotFoundException("Student Not Found to Delete");
    }
    return { message: "Student Deleted Successfully" }
  }
}