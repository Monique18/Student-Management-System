import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentModule } from './student/student.module';
import { AssignmentModule } from './assignment/assignment.module';
import { MyConfigModule } from './config/config.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileModule } from './profile/profile.module';
import { CourseModule } from './course/course.module';

@Module({
  imports: [StudentModule,AssignmentModule, MyConfigModule, ProfileModule,CourseModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'Mp726957395!',
      database: process.env.DATABASE || 'studentSystem_db',
      synchronize: false,
      autoLoadEntities: true,

    }),
    ProfileModule,
    CourseModule,
    StudentModule,
    AssignmentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
