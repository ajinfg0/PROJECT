import { Entity,PrimaryGeneratedColumn,ManyToOne,JoinColumn,Column,} from 'typeorm';
import { Student } from '../student/student.entity';
import { Course } from '../course/course.entity';

@Entity('enrollments')
export class Enrollment {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  enrollId: number;

  //  Student Relation
  @ManyToOne(() => Student, (student) => student.enrollments, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'student_id' })
  student: Student;

  //  Course Relation
  @ManyToOne(() => Course, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  enrollDate: Date;

  @Column({ type: 'text' })
  status: string; // ACTIVE / INACTIVE / COMPLETED 
}