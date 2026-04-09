import { Entity, Column, PrimaryGeneratedColumn,OneToMany } from 'typeorm';
import { Enrollment } from '../enrolle/enrolle.entity';
import { Address } from '../address/address.entity';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()//PK
  id: number;
 
  @Column({ name: 'student_name', length: 100 })
  studentName: string;

  @Column ({name: 'age', nullable: true, default:18})
  age: number;

  @Column({ type: 'date' })
  DOB: Date;

  @Column({ type: 'text', nullable: true })
  gender: string;

  @Column({ type: 'varchar', length: 15, unique: true })
  phone: string;

  @Column({ type: 'text', unique: true })
  email: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  admissionDate: Date;

  @Column({ type: 'text', nullable: true })
  photo: string;

  @Column({ name: 'student_id', unique: true })
  studentId: string; // custom ID

  @OneToMany(() => Enrollment, (enrollment) => enrollment.student)
 enrollments: Enrollment[];//Relation FK

  @OneToMany(() => Address, (address) => address.student)
  addresses: Address[];//Relation FK
}