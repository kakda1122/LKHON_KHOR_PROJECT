import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { EnrollmentService } from './enrollment.service';
import { EnrollmentDuration, EnrollmentStatus } from './enrollment.entity';
import { RolesGuard, Roles } from '../auth/roles.guard';

@Controller('enrollments')
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createEnrollment(
    @Request() req: any,
    @Body() body: {
      studentName: string;
      studentAge: number;
      phone?: string;
      email?: string;
      duration: EnrollmentDuration;
      notes?: string;
    },
  ) {
    return this.enrollmentService.createEnrollment(req.user.id, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('my')
  getUserEnrollments(@Request() req: any) {
    return this.enrollmentService.getUserEnrollments(req.user.id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'superadmin')
  @Get()
  getAllEnrollments() {
    return this.enrollmentService.getAllEnrollments();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  getEnrollment(@Param('id') id: string) {
    return this.enrollmentService.getEnrollment(+id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'superadmin')
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: EnrollmentStatus }) {
    return this.enrollmentService.updateStatus(+id, body.status);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'superadmin')
  @Post(':id/attendance')
  markAttendance(
    @Param('id') id: string,
    @Body() body: { date: string; present: boolean; notes?: string },
  ) {
    return this.enrollmentService.markAttendance(+id, body.date, body.present, body.notes);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'superadmin')
  @Get(':id/attendance')
  getAttendance(@Param('id') id: string) {
    return this.enrollmentService.getAttendance(+id);
  }
}