import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Course} from './entities/course.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Course)
    private CourseRepo: Repository<Course>,
  ){}

  async create(dto: CreateCourseDto): Promise<Course> {
    const newCourse = new Course();
    newCourse.title = dto.title;
    newCourse.code = dto.code;
    // is studentID going to be auto generated?
    
    return await this.CourseRepo.save(newCourse);
  }

  async findAll(): Promise<Course[]>{
    return this.CourseRepo.find({
      relations: ['student', 'assignments'],
    });
  }

  async findOne(id: string): Promise<Course>{
      const course = await this.CourseRepo.findOneBy({ id});

      if (!course){
        throw new NotFoundException(`Course with ID ${id} not found`)
        
      }
      return course;  //why is it saying that course is null?
   
  }

  async update(id: string, dto: UpdateCourseDto): Promise<string> {
    await this.CourseRepo.update(id,dto) //but my dto exists
    return "Student updated successfully";
  }

  async remove(id: string) {
    await this.CourseRepo.delete({id })
    return "Course deleted successfully";
  }
}
