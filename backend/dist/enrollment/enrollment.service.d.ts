import { Repository } from 'typeorm';
import { Enrollment, Attendance, EnrollmentDuration, EnrollmentStatus } from './enrollment.entity';
import { User } from '../auth/auth.entity';
export declare class EnrollmentService {
    private enrollmentRepository;
    private attendanceRepository;
    private userRepository;
    constructor(enrollmentRepository: Repository<Enrollment>, attendanceRepository: Repository<Attendance>, userRepository: Repository<User>);
    createEnrollment(userId: number, data: {
        studentName: string;
        studentAge: number;
        phone?: string;
        email?: string;
        duration: EnrollmentDuration;
        notes?: string;
    }): Promise<Enrollment>;
    getUserEnrollments(userId: number): Promise<Enrollment[]>;
    getAllEnrollments(): Promise<Enrollment[]>;
    getEnrollment(id: number): Promise<Enrollment>;
    updateStatus(id: number, status: EnrollmentStatus): Promise<Enrollment>;
    markAttendance(enrollmentId: number, date: string, present: boolean, notes?: string): Promise<Attendance>;
    getAttendance(enrollmentId: number): Promise<Attendance[]>;
    getAttendanceForDateRange(startDate: string, endDate: string): Promise<Attendance[]>;
}
