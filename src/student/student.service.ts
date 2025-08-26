import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { userId },
      include: { enrolledCourses: true },
    });
    if (!student) throw new NotFoundException('Student profile not found');
    return student;
  }

  async enrollInCourse(userId: string, courseId: string) {
    // Check if course exists
    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new NotFoundException('Course not found');
    // Enroll student
    return this.prisma.studentProfile.update({
      where: { userId },
      data: {
        enrolledCourses: { connect: { id: courseId } },
      },
    });
  }

  async getProgress(studentId: string) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { id: studentId },
      select: { progress: true, hybridGrades: true },
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }
}
