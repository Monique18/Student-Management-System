import { Column, Entity,OneToMany,ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Assignment } from "src/assignment/entities/assignment.entity";
import { Student } from "src/student/entities/student.entity";

@Entity()
export class Course {
    @PrimaryGeneratedColumn('uuid')
    id!:string;

    @Column()
    title!:string;

    @Column({unique: true})
    code!:string;

    @ManyToOne(() => Student, (student) => student.course, {
    onDelete: 'CASCADE',
   })
    student!: Student;

  @OneToMany(() => Assignment, (assignment) => assignment.course, {
    cascade: true,
  })
  assignments!: Assignment[];




}
