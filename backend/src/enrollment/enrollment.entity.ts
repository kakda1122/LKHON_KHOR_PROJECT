import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../auth/auth.entity';

export type EnrollmentDuration = '3months' | '6months' | '12months';
export type EnrollmentStatus = 'pending' | 'active' | 'completed' | 'cancelled';

@Entity('enrollments')
export class Enrollment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number;

  @Column()
  studentName!: string;

  @Column()
  studentAge!: number;

  @Column({ nullable: true })
  phone!: string;

  @Column({ nullable: true })
  email!: string;

  @Column()
  duration!: EnrollmentDuration;

  @Column({ default: 'pending' })
  status!: EnrollmentStatus;

  @Column({ type: 'date', nullable: true })
  startDate!: string;

  @Column({ type: 'date', nullable: true })
  endDate!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  fee!: number;

  @Column({ nullable: true })
  notes!: string;

  @Column({ default: false })
  attendanceTracking!: boolean;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  @CreateDateColumn()
  created_at!: Date;
}

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  enrollmentId!: number;

  @Column({ type: 'date' })
  date!: string;

  @Column({ default: false })
  present!: boolean;

  @Column({ nullable: true })
  notes!: string;

  @ManyToOne(() => Enrollment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'enrollmentId' })
  enrollment!: Enrollment;

  @CreateDateColumn()
  created_at!: Date;
}