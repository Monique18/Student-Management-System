import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { Repository } from 'typeorm';


@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ){}

  async create(dto: CreateStudentDto): Promise<Student> {
    const newStudent = new Student();
    newStudent.name = dto.name;
    newStudent.email = dto.email;

    return await this.studentRepo.save(newStudent); // saves the new student in the student table 
  }

  async findAll(): Promise<Student[]> {
    return this.studentRepo.find({
      relations: ['profile', 'courses','assignments'],
    }); //returns all the students
  }

  async findOne(id: string): Promise<Student> {
    const student = await this.studentRepo.findOne({
      where: { id},
      relations: ['profile', 'courses', 'assignments'],
     });

    if (!student){
      throw new NotFoundException(`Student with ID ${id} not found`)
    }
    return student;
      
  }

  async update(id: string, dto: UpdateStudentDto): Promise<Student> {
    const student = await this.studentRepo.findOneBy({ id });

    if (!student){
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    Object.assign(student,dto)

    return this.studentRepo.save(student);
  }

  async remove(id: string ): Promise<{message:string}> {
    const student = await this.findOne(id);

    await this.studentRepo.softDelete(id);

    return {
      message: 'Student soft deleted succesfully',
    };
  }
}
