import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";


export class CreateProfileDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    bio!: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    avatarUrl!: string;


    @ApiProperty()
    @IsString()
    studentId!: string;
}
