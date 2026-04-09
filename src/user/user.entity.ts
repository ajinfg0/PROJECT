import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('user_table')
export class User {
  @PrimaryGeneratedColumn('increment')
  user_id!: number;

  @Column({ length: 100 })
  user_name!: string;

  @Column({ length: 50, unique: true })
  role!: string;

  @Column({ default: true })
  is_active!: boolean;

}