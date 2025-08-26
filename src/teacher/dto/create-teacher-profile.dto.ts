import { IsString, IsOptional, IsArray, IsNumber, IsObject, IsBoolean, Min } from "class-validator"

export class CreateTeacherProfileDto {
  @IsOptional()
  @IsString()
  bio?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  subjects?: string[]

  @IsOptional()
  @IsNumber()
  @Min(0)
  hourlyRate?: number

  @IsOptional()
  @IsNumber()
  @Min(0)
  monthlyRate?: number

  @IsOptional()
  @IsObject()
  packageOffers?: any

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  badges?: string[]

  @IsOptional()
  @IsBoolean()
  visibilityBoost?: boolean
}
