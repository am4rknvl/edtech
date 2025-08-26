import { Controller, Get, Post, Body, Req, UseGuards, Param } from '@nestjs/common';
import { StudentService } from '../student/student.service';
import { EnrollCourseDto } from '../student/dto/enroll-course.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('students')
@UseGuards(JwtAuthGuard)
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get('me')
  getProfile(@Req() req) {
    return this.studentService.getProfile(req.user.id);
  }

  @Post('enroll')
  enroll(@Req() req, @Body() dto: EnrollCourseDto) {
    return this.studentService.enrollInCourse(req.user.id, dto.courseId);
  }

  @Get(':id/progress')
  getProgress(@Param('id') id: string) {
    return this.studentService.getProgress(id);
  }
}
