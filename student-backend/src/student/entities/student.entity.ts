import { Profile } from "src/profile/entities/profile.entity";
import { Course } from "src/course/entities/course.entity";
import { Assignment } from "src/assignment/entities/assignment.entity";
import { Column, Entity, OneToOne,
    OneToMany, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('students')  //table on the database
export class Student {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()  //marks a specific class property as a table column
    name!: string;

    @Column({unique: true})
    email!:string;

    
    @OneToOne(() => Profile, (profile) => profile.student,{
        cascade:true,
    })
    profile!: Profile;

    @OneToMany(() => Course, (course) => course.student,{
        cascade: true,
    })
    course!: Course[];

    @ManyToMany(() => Assignment, (assignment)=> assignment.student)
    assignment!: Assignment[];

}
