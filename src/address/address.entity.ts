import {Entity,Column,PrimaryGeneratedColumn,ManyToOne,JoinColumn,} from 'typeorm';
import { Student } from '../student/student.entity';

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn()//PK
  addressId: number;

  @ManyToOne(() => Student, (student) => student.addresses, {
    nullable: false,
    onDelete: 'CASCADE',//Relation FK
  })
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @Column({ type: 'text' })
  addressType: string; // HOME, OFFICE

  @Column({ type: 'text' })
  street: string;

  @Column({ type: 'text' })
  city: string;

  @Column({ type: 'text' })
  state: string;

  @Column({ type: 'text' })
  pincode: string;

  @Column({ type: 'text' })
  country: string;
}