import { IsJSON, IsInt } from 'class-validator';

export class CreateQuizDto {
  @IsJSON()
  questions: any;

  @IsJSON()
  answers: any;

  @IsInt()
  maxScore: number;
}
