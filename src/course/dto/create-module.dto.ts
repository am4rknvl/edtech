import { IsString, IsInt } from 'class-validator';

export class CreateModuleDto {
  @IsString()
  courseId: string;

  @IsString()
  title: string;

  @IsInt()
  order: number;
}
