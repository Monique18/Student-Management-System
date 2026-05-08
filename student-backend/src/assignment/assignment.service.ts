import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Assignment } from './entities/assignment.entity';
import { In, Repository } from 'typeorm';
import { Course } from 'src/course/entities/course.entity';
import { Student } from 'src/student/entities/student.entity';

@Injectable()
export class AssignmentService {
  constructor(
    @InjectRepository(Assignment)
    private readonly assignmentRepo: Repository<Assignment>,

     @InjectRepository(Course)
    private courseRepo: Repository<Course>,

    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ){}

  async create(dto: CreateAssignmentDto): Promise<Assignment> {
    const course = await this.courseRepo.findOneBy({
      id: dto.courseId,
    });

    if (!course){
      throw new NotFoundException(`Course with ID ${dto.courseId} not found`);
    }

    const assignment =  this.assignmentRepo.create ({
      title: dto.title,
      dueDate: dto.dueDate,
      course,
    });

     if (dto.studentIds && dto.studentIds.length > 0) {
      const students = await this.studentRepo.findBy({
        id: In(dto.studentIds),
      });

      assignment.students = students;
    }
  
    return  await this.assignmentRepo.save(assignment);
  }

  async findAll(): Promise<Assignment[]> {
    return this.assignmentRepo.find({
      relations: ['course', 'students'],
    });
  }

  async findOne(id: string): Promise<Assignment> {
    const assignment = await this.assignmentRepo.findOne({ 
      where: {id},
    relations: ['course', 'students'],
   });

    if (!assignment){
      throw new NotFoundException(`Assignment with ID ${id} not found`) //foundOneBy can teturn null this is to handle that null value
    }
    return assignment;
  }

  async update(id: string, dto: UpdateAssignmentDto): Promise<Assignment> {
    const assignment = await this.findOne(id);

    if (dto.title !== undefined){
      assignment.title = dto.title;
    }

    if (dto.dueDate !== undefined){
      assignment.dueDate = dto.dueDate;
    }

    if (dto.courseId !== undefined){
      const course = await this.courseRepo.findOneBy({
        id: dto.courseId
      });

      if (!course){
        throw new NotFoundException(`Course with ID ${dto.courseId} not found`);
      }
      assignment.course = course;
     
    }
  
  if (dto.studentIds !== undefined){
    const students = await this.studentRepo.findBy({
      id: In(dto.studentIds)
    });

    assignment.students = students;
  }
    return this.assignmentRepo.save(assignment);
  }

  async remove(id: string): Promise<{ message:string}> {
    const assignment = await this.findOne(id);

    await this.assignmentRepo.remove(assignment);
    return {
      message: 'Assignment deleted successfully',
    };
  }
}
