import { IsString, IsInt } from 'class-validator';

export class LessonXPDto {
  @IsString()
  lessonId: string;

  @IsInt()
  xp: number;
}
