import { Module } from '@nestjs/common';
import { StudentService } from '../student/student.service';
import { StudentController } from '../student/student.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [StudentController],
  providers: [StudentService],
  exports: [StudentService],
})
export class StudentModule {}
