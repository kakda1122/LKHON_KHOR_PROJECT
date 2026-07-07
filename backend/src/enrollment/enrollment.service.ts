import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Enrollment, Attendance, EnrollmentDuration, EnrollmentStatus } from './enrollment.entity';
import { User } from '../auth/auth.entity';

const FEE_MAP: Record<EnrollmentDuration, number> = {
  '3months': 150,
  '6months': 250,
  '12months': 400,
};

@Injectable()
export class EnrollmentService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollmentRepository: Repository<Enrollment>,
    @InjectRepository(Attendance)
    private attendanceRepository: Repository<Attendance>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async createEnrollment(
    userId: number,
    data: {
      studentName: string;
      studentAge: number;
      phone?: string;
      email?: string;
      duration: EnrollmentDuration;
      notes?: string;
    },
  ): Promise<Enrollment> {
    const fee = FEE_MAP[data.duration];
    const startDate = new Date().toISOString().split('T')[0];
    let endDate = new Date();
    switch (data.duration) {
      case '3months': endDate.setMonth(endDate.getMonth() + 3); break;
      case '6months': endDate.setMonth(endDate.getMonth() + 6); break;
      case '12months': endDate.setMonth(endDate.getMonth() + 12); break;
    }

    const enrollment = this.enrollmentRepository.create({
      userId,
      studentName: data.studentName,
      studentAge: data.studentAge,
      phone: data.phone,
      email: data.email,
      duration: data.duration,
      fee,
      startDate,
      endDate: endDate.toISOString().split('T')[0],
      status: 'active',
      notes: data.notes,
    });

    return this.enrollmentRepository.save(enrollment);
  }

  async getUserEnrollments(userId: number): Promise<Enrollment[]> {
    return this.enrollmentRepository.find({
      where: { userId },
      order: { created_at: 'DESC' },
    });
  }

  async getAllEnrollments(): Promise<Enrollment[]> {
    return this.enrollmentRepository.find({
      relations: { user: true },
      order: { created_at: 'DESC' },
    });
  }

  async getEnrollment(id: number): Promise<Enrollment> {
    const enrollment = await this.enrollmentRepository.findOne({
      where: { id },
      relations: { user: true },
    });
    if (!enrollment) throw new NotFoundException('Enrollment not found');
    return enrollment;
  }

  async updateStatus(id: number, status: EnrollmentStatus): Promise<Enrollment> {
    const enrollment = await this.getEnrollment(id);
    enrollment.status = status;
    return this.enrollmentRepository.save(enrollment);
  }

  // Attendance
  async markAttendance(enrollmentId: number, date: string, present: boolean, notes?: string): Promise<Attendance> {
    const enrollment = await this.enrollmentRepository.findOne({ where: { id: enrollmentId } });
    if (!enrollment) throw new NotFoundException('Enrollment not found');

    let attendance = await this.attendanceRepository.findOne({ where: { enrollmentId, date } });
    if (attendance) {
      attendance.present = present;
      attendance.notes = notes || attendance.notes;
    } else {
      attendance = this.attendanceRepository.create({ enrollmentId, date, present, notes });
    }
    return this.attendanceRepository.save(attendance);
  }

  async getAttendance(enrollmentId: number): Promise<Attendance[]> {
    return this.attendanceRepository.find({
      where: { enrollmentId },
      order: { date: 'ASC' },
    });
  }

  async getAttendanceForDateRange(startDate: string, endDate: string): Promise<Attendance[]> {
    return this.attendanceRepository.find({
      where: { date: Between(startDate, endDate) },
      relations: { enrollment: true },
      order: { date: 'ASC' },
    });
  }
}