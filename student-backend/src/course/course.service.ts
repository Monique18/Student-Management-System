import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from 'src/student/entities/student.entity';
import { In,Repository } from 'typeorm';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './entities/course.entity';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Course)
    private courseRepo: Repository<Course>,

    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ) {}

  async create(dto: CreateCourseDto): Promise<Course> {
    const course = this.courseRepo.create({
      title: dto.title,
      code: dto.code,
    });

    return this.courseRepo.save(course);
  }

  async findAll(): Promise<Course[]> {
    return this.courseRepo.find({
      relations: ['students', 'assignments'],
    });
  }

  async findOne(id: string): Promise<Course> {
    const course = await this.courseRepo.findOne({
      where: { id },
      relations: ['students', 'assignments'],
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    return course;
  }

  async update(id: string, dto: UpdateCourseDto): Promise<Course> {
    const course = await this.findOne(id);

    if (dto.title !== undefined) course.title = dto.title;
    if (dto.code !== undefined) course.code = dto.code;
    

    return this.courseRepo.save(course);
  }

  async remove(id: string): Promise<{ message: string }> {
    const course = await this.findOne(id);

    await this.courseRepo.remove(course);

    return {
      message: 'Course deleted successfully',
    };
  }


  //To prevent duplicate course enrollment for the same student
  async enrollStudentInCourses(
    studentId: string,
    courseIds: string[],
  ): Promise <Student> {
    const student = await this.studentRepo.findOne({ 
      where: {id: studentId},
      relations: ['courses'],  //not sure about this
    });

    if (!student){
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }
    
    if (!courseIds || courseIds.length === 0) {
      throw new BadRequestException('Please provide at least one course ID');
    }

    const courses = await this.courseRepo.findBy({
      id: In(courseIds),
    });

    if (courses.length !== courseIds.length) {
      throw new NotFoundException('One or more courses were not found');
    }

    const alreadyEnrolled = courses.filter((course) =>
    student.courses?.some((existingCourse) => existingCourse.id === course.id),
  );
    
  if (alreadyEnrolled.length > 0) {
    const names = alreadyEnrolled.map((course) => course.title).join(', ');

    throw new BadRequestException(
      `student is already enrolled in ${names}`,
    );
  }
  student.courses = [...(student.courses || []), ...courses];

    return this.studentRepo.save(student);  
  }

  
}