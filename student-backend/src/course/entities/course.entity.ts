import { Column, Entity,OneToMany,ManyToOne, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToMany } from "typeorm";
import { Assignment } from "../../assignment/entities/assignment.entity";
import { Student } from "../../student/entities/student.entity";

@Entity('Courses')
export class Course {
    @PrimaryGeneratedColumn('uuid')
    id!:string;

    @Column()
    title!:string;

    @Column({unique: true})
    code!:string;

    @ManyToMany(() => Student, (student) => student.courses) 
    students!: Student[];  

  @OneToMany(() => Assignment, (assignment) => assignment.course, {
    cascade: true,
  })
  assignments!: Assignment[];

  @CreateDateColumn()
  createdAt!:Date;

  @UpdateDateColumn()
  updatedAt!:Date;




}
