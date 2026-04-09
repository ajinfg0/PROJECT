import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  courseId: number;

  @Column({ length: 100 })
  courseName: string;

  @Column({ length: 100, unique: true,   })
  courseCode: string; // CAD-01, JAVA-01

  @Column({ type: 'int' })
  duration: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalFee: number;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'text' })
  status: string; 
}