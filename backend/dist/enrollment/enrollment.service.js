"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnrollmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const enrollment_entity_1 = require("./enrollment.entity");
const auth_entity_1 = require("../auth/auth.entity");
const FEE_MAP = {
    '3months': 150,
    '6months': 250,
    '12months': 400,
};
let EnrollmentService = class EnrollmentService {
    enrollmentRepository;
    attendanceRepository;
    userRepository;
    constructor(enrollmentRepository, attendanceRepository, userRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.attendanceRepository = attendanceRepository;
        this.userRepository = userRepository;
    }
    async createEnrollment(userId, data) {
        const fee = FEE_MAP[data.duration];
        const startDate = new Date().toISOString().split('T')[0];
        let endDate = new Date();
        switch (data.duration) {
            case '3months':
                endDate.setMonth(endDate.getMonth() + 3);
                break;
            case '6months':
                endDate.setMonth(endDate.getMonth() + 6);
                break;
            case '12months':
                endDate.setMonth(endDate.getMonth() + 12);
                break;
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
    async getUserEnrollments(userId) {
        return this.enrollmentRepository.find({
            where: { userId },
            order: { created_at: 'DESC' },
        });
    }
    async getAllEnrollments() {
        return this.enrollmentRepository.find({
            relations: { user: true },
            order: { created_at: 'DESC' },
        });
    }
    async getEnrollment(id) {
        const enrollment = await this.enrollmentRepository.findOne({
            where: { id },
            relations: { user: true },
        });
        if (!enrollment)
            throw new common_1.NotFoundException('Enrollment not found');
        return enrollment;
    }
    async updateStatus(id, status) {
        const enrollment = await this.getEnrollment(id);
        enrollment.status = status;
        return this.enrollmentRepository.save(enrollment);
    }
    async markAttendance(enrollmentId, date, present, notes) {
        const enrollment = await this.enrollmentRepository.findOne({ where: { id: enrollmentId } });
        if (!enrollment)
            throw new common_1.NotFoundException('Enrollment not found');
        let attendance = await this.attendanceRepository.findOne({ where: { enrollmentId, date } });
        if (attendance) {
            attendance.present = present;
            attendance.notes = notes || attendance.notes;
        }
        else {
            attendance = this.attendanceRepository.create({ enrollmentId, date, present, notes });
        }
        return this.attendanceRepository.save(attendance);
    }
    async getAttendance(enrollmentId) {
        return this.attendanceRepository.find({
            where: { enrollmentId },
            order: { date: 'ASC' },
        });
    }
    async getAttendanceForDateRange(startDate, endDate) {
        return this.attendanceRepository.find({
            where: { date: (0, typeorm_2.Between)(startDate, endDate) },
            relations: { enrollment: true },
            order: { date: 'ASC' },
        });
    }
};
exports.EnrollmentService = EnrollmentService;
exports.EnrollmentService = EnrollmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(enrollment_entity_1.Enrollment)),
    __param(1, (0, typeorm_1.InjectRepository)(enrollment_entity_1.Attendance)),
    __param(2, (0, typeorm_1.InjectRepository)(auth_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], EnrollmentService);
//# sourceMappingURL=enrollment.service.js.map