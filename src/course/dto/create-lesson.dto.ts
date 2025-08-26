import { IsString, IsInt, IsEnum } from 'class-validator';
import { LessonType } from '@prisma/client';

export class CreateLessonDto {
  @IsString()
  moduleId: string;

  @IsString()
  title: string;

  @IsString()
  content: string;

  @IsInt()
  order: number;

  @IsEnum(Object.values(LessonType), { message: 'lessonType must be a valid LessonType' })
  lessonType: LessonType;
}
