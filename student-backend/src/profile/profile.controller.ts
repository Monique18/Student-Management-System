import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles.guard';
import { Role } from 'src/auth/role.enums';
import { Roles } from 'src/auth/roles.decorator';

@Controller('profile')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @ApiOperation({summary: 'Used to create a new profile'})
  @Post()
  @Roles(Role.ADMIN) 
  async create(@Body() createProfileDto: CreateProfileDto) {
    return this.profileService.create(createProfileDto);
  }

  @Get()
  @Roles(Role.ADMIN) 
  async findAll() {
    return this.profileService.findAll();
  }

  @Get(':id')
  @Roles(Role.ADMIN) 
  async findOne(@Param('id') id: string) {
    return this.profileService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN) 
  async update(@Param('id') id: string, @Body() updateProfileDto: UpdateProfileDto) {
    return this.profileService.update(id, updateProfileDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN ) 
  async remove(@Param('id') id: string) {
    return this.profileService.remove(id);
  }
}
