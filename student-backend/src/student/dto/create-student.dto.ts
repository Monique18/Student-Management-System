import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateStudentDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    name!:string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    email!:string;
}
