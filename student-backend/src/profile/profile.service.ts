import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './entities/profile.entity';
import { Repository } from 'typeorm';
import { Student } from 'src/student/entities/student.entity';
import { profile } from 'console';


@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private  readonly profileRepo: Repository<Profile>,

    //adding student so I can link the profile to a student
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ){}

  async create(dto: CreateProfileDto): Promise<Profile> {
    const student = await this.studentRepo.findOneBy({ id: dto.studentId});

    if (!student){
      throw new NotFoundException('Student not found');
    }

    const profile = this.profileRepo.create({
      bio: dto.bio,
      avatarUrl: dto.avatarUrl,
      student,
    });

    return await this.profileRepo.save(profile);
  }

  async findAll(): Promise<Profile[]> {
    return this.profileRepo.find({
      relations: ['student'],
    });

  }

  async findOne(id: string): Promise<Profile> {
    const profile = await this.profileRepo.findOneBy({id });

    if (!profile){
      throw new NotFoundException(`Profile with ID ${id} not found`)
    }
    return profile;
  }

  async update(id: string, dto: UpdateProfileDto): Promise<Profile> {
    const profile = await this.profileRepo.findOne({ 
      where: { id },
      relations: ['student'],
    });

    if (!profile){
      throw new NotFoundException (`Profile with ID ${id} not found`);
    }

    if (dto.bio !== undefined) profile.bio = dto.bio;
    if (dto.avatarUrl !== undefined) profile.avatarUrl = dto.avatarUrl;

    if (dto.studentId){
      const student = await this.studentRepo.findOneBy({ id: dto.studentId});


      if (!student){
        throw new NotFoundException('Student not found')
      }

      profile.student = student;
    }

    //Object.assign(profile, dto);
    return this.profileRepo.save(profile);
  }

  async remove(id: string ): Promise<string> {
    this.profileRepo.delete({id})
    return "Profile deleted successfuly!";
  }
}
