import { User } from '../auth/auth.entity';
export type EnrollmentDuration = '3months' | '6months' | '12months';
export type EnrollmentStatus = 'pending' | 'active' | 'completed' | 'cancelled';
export declare class Enrollment {
    id: number;
    userId: number;
    studentName: string;
    studentAge: number;
    phone: string;
    email: string;
    duration: EnrollmentDuration;
    status: EnrollmentStatus;
    startDate: string;
    endDate: string;
    fee: number;
    notes: string;
    attendanceTracking: boolean;
    user: User;
    created_at: Date;
}
export declare class Attendance {
    id: number;
    enrollmentId: number;
    date: string;
    present: boolean;
    notes: string;
    enrollment: Enrollment;
    created_at: Date;
}
