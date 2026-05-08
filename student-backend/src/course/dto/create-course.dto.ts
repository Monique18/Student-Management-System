import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateCourseDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    title!:string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    code!: string;

   
}
