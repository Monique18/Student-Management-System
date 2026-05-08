import { IsArray, IsNotEmpty, IsString } from 'class-validator';

export class EnrollStudentDto {
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  courseIds!: string[];
}