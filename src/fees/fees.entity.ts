import {Entity,Column,PrimaryColumn,ManyToOne,JoinColumn,BeforeInsert, PrimaryGeneratedColumn} from 'typeorm';
import { Enrollment } from '../enrolle/enrolle.entity';

@Entity('fees')
export class Fees {
  @PrimaryGeneratedColumn()
  feesId: number; // 1001, 1002...

  @ManyToOne(() => Enrollment, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'enroll_id' })
  enrollment: Enrollment;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amountPaid: number;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  paymentDate: Date;

  @Column({ type: 'text' })
  paymentMode: string; // CASH,UPI,BANK

  @Column({ type: 'varchar', nullable: true, unique: true })
  transactionId: string;

  @Column({ type: 'text' })
  paymentStatus: string; // PAID,PARTIAL,UNPAID
}