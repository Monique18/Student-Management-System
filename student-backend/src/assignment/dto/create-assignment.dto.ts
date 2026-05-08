import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsDateString, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateAssignmentDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    title!: string;

    @ApiProperty()
    @IsDateString()
    dueDate!: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    courseId!: string;

    @ApiProperty()
    @IsOptional()
    @IsArray()
    studentIds?: string [];
}
