import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/auth/role.enums';


@Controller('assignment')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  @ApiOperation({summary:'Used to create a new assignment'})   //this adds a description in swagger assignment entity
  @Post()
   @Roles(Role.ADMIN, Role.TEACHER) 
  async create(@Body() createAssignmentDto: CreateAssignmentDto) {
    return this.assignmentService.create(createAssignmentDto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.TEACHER) 
  async findAll() {
    return this.assignmentService.findAll();
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.TEACHER) 
  async findOne(@Param('id') id: string) {
    return this.assignmentService.findOne(id);
  }

  @Patch(':id')
   @Roles(Role.ADMIN, Role.TEACHER) 
  async update(@Param('id') id: string, @Body() updateAssignmentDto: UpdateAssignmentDto) {
    return this.assignmentService.update(id, updateAssignmentDto);
  }

  @Delete(':id')
   @Roles(Role.ADMIN, Role.TEACHER) 
  async remove(@Param('id') id: string) {
    return this.assignmentService.remove(id);
  }
}
