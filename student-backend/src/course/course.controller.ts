import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/auth/role.enums';
import { EnrollStudentDto } from './dto/enroll-student.dto';

@Controller('course')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @ApiOperation({summary:'Used to create a new course'})

  @Post()
  @Roles(Role.ADMIN, Role.TEACHER) 
  async create(@Body() createCourseDto: CreateCourseDto) {
    return this.courseService.create(createCourseDto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.TEACHER, Role.STUDENT) 
   async findAll() {
    return this.courseService.findAll();
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.TEACHER) 
   async findOne(@Param('id') id: string) {
    return this.courseService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.TEACHER) 
  async update(@Param('id') id: string, @Body() updateCourseDto: UpdateCourseDto) {
    return this.courseService.update(id, updateCourseDto);
  }

   @Delete(':id')
   @Roles(Role.ADMIN, Role.TEACHER) 
  async remove(@Param('id') id: string) {
    return this.courseService.remove(id);
  }

  @Patch('enroll/:studentId')
  //@UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  enrolStudentInCourses(
    @Param('studentId') studentId: string,
    @Body() enrollStudentDto: EnrollStudentDto,
  ){
    return this.courseService.enrollStudentInCourses(
      studentId, 
      enrollStudentDto.courseIds,
    );
  }

 
}
