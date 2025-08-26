import { IsString, IsJSON, IsOptional, IsInt } from 'class-validator';

export class AttemptLessonDto {
  @IsString()
  lessonId: string;

  @IsJSON()
  answers: any;

  @IsOptional()
  @IsInt()
  timeSpent?: number; // seconds
}
