import { IsString, IsEnum, IsOptional } from 'class-validator';
import { CourseVisibility } from '@prisma/client';

export class CreateCourseDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(CourseVisibility)
  @IsOptional()
  visibility?: CourseVisibility = CourseVisibility.PUBLIC;
}
