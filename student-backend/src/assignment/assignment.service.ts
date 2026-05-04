import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Assignment } from './entities/assignment.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AssignmentService {
  constructor(
    @InjectRepository(Assignment)
    private readonly assignmentRepo: Repository<Assignment>,
  ){}

  async create(createAssignmentDto: CreateAssignmentDto): Promise<Assignment> {
    const newAssignment = new Assignment();
    newAssignment.title = createAssignmentDto.title;
    newAssignment.dueDate = createAssignmentDto.dueDate;
  
    return await this.assignmentRepo.save(newAssignment);
  }

  async findAll(): Promise<Assignment[]> {
    return this.assignmentRepo.find();
  }

  async findOne(id: string): Promise<Assignment> {
    const assignment = await this.assignmentRepo.findOneBy({ id });

    if (!assignment){
      throw new NotFoundException(`Assignment with ID ${id} not found`) //foundOneBy can teturn null this is to handle that null value
    }
    return assignment;
  }

  async update(id: string, updateAssignmentDto: UpdateAssignmentDto): Promise<string> {
    await this.assignmentRepo.update(updateAssignmentDto.id, updateAssignmentDto)
    return "Assignment updated successfully";
  }

  async remove(id: string): Promise<string> {
    this.assignmentRepo.delete({id: id});
    return "Assignment deleted successfully";
  }
}
