import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './course.entity';
import { CreateCourseDto } from './course dto/create-course.dto';
import { UpdateCourseDto } from './course dto/update-course.dto';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Course)
    private courseRepo: Repository<Course>,
  ) { }

  //  PRIVATE FUNCTION (Reusable)
  private async generateCourseCode(prefix: string): Promise<string> {
    const upperPrefix = prefix.toUpperCase();



    const lastCourse = await this.courseRepo.findOne({
      where: { courseCode: Like(`${upperPrefix}-%`) },
      order: { courseCode: 'DESC' },
    });

    let seq = 1;

    if (lastCourse) {
      const lastSeq = parseInt(lastCourse.courseCode.split('-')[1], 10);
      seq = lastSeq + 1;
    }

    return `${upperPrefix}-${seq.toString().padStart(2, '0')}`;
  }

  //  CREATE (uses code generator)
  //   async create(dto: CreateCourseDto): Promise<Course> {
  //     const courseCode = await this.generateCourseCode(dto.prefix);

  //     const course = this.courseRepo.create({
  //       ...dto,
  //       courseCode,
  //     });

  //     const saved = await this.courseRepo.save(course);

  //     saved.courseCode = `${dto.prefix}-${saved.courseId.toString().padStart(2, '0')}`;

  //     try {
  //   return await this.courseRepo.save(saved); 
  // } catch (error) {
  //   if (error.code === '23505') {
  //     throw new BadRequestException('Course code conflict, try again');
  //   }
  //   throw error;
  // }
  //   }

  async create(dto: CreateCourseDto): Promise<Course> {

    const course = this.courseRepo.create({
      ...dto,
    });

const savedCourse = await this.courseRepo.save(course);


    const prefix = dto.prefix.toUpperCase();
    savedCourse.courseCode = `${prefix}-${savedCourse.courseId
      .toString()
      .padStart(2, '0')}`;


    return this.courseRepo.save(savedCourse);
  }

  //  GET ALL
  findAll(): Promise<Course[]> {
    return this.courseRepo.find();
  }

  //  GET ONE
  async findOne(id: number): Promise<Course> {
    const course = await this.courseRepo.findOneBy({ courseId: id });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  //  UPDATE
  async update(id: number, dto: UpdateCourseDto): Promise<Course> {
    const course = await this.findOne(id);

    Object.assign(course, dto);

    return this.courseRepo.save(course);
  }

  //  UPDATE PARTIAL
  async updatePartial(id: number, dto: Partial<UpdateCourseDto>) {
    const course = await this.courseRepo.update({ courseId: id }, dto);
    if (course.affected === 0) {
      throw new NotFoundException("Course not found");
    }
    return { message: "Course Updated Successfully" };
  }

  //  DELETE
  async remove(id: number): Promise<{ message: string }> {
    const course = await this.findOne(id);
    await this.courseRepo.remove(course);
    return { message: "Course Deleted Successfully" };
  }
}