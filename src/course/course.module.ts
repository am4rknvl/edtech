import { Module } from '@nestjs/common';
import { CourseService } from '../course/course.service';
import { CourseController } from '../course/course.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [CourseController],
  providers: [CourseService],
  exports: [CourseService],
})
export class CourseModule {}
