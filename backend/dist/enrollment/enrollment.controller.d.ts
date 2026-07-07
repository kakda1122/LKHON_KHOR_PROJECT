import { EnrollmentService } from './enrollment.service';
import { EnrollmentDuration, EnrollmentStatus } from './enrollment.entity';
export declare class EnrollmentController {
    private readonly enrollmentService;
    constructor(enrollmentService: EnrollmentService);
    createEnrollment(req: any, body: {
        studentName: string;
        studentAge: number;
        phone?: string;
        email?: string;
        duration: EnrollmentDuration;
        notes?: string;
    }): Promise<import("./enrollment.entity").Enrollment>;
    getUserEnrollments(req: any): Promise<import("./enrollment.entity").Enrollment[]>;
    getAllEnrollments(): Promise<import("./enrollment.entity").Enrollment[]>;
    getEnrollment(id: string): Promise<import("./enrollment.entity").Enrollment>;
    updateStatus(id: string, body: {
        status: EnrollmentStatus;
    }): Promise<import("./enrollment.entity").Enrollment>;
    markAttendance(id: string, body: {
        date: string;
        present: boolean;
        notes?: string;
    }): Promise<import("./enrollment.entity").Attendance>;
    getAttendance(id: string): Promise<import("./enrollment.entity").Attendance[]>;
}
