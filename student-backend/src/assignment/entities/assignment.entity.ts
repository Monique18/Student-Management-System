import { Column,ManyToMany, ManyToOne, Entity, JoinTable, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "src/course/entities/course.entity";
import { Student } from "src/student/entities/student.entity";

@Entity()
export class Assignment {
    @PrimaryGeneratedColumn( "uuid")
    id!:string;

    @Column()
    title!: string;

    @Column({type: 'date'})
    dueDate!: string;

@ManyToOne(() => Course, (course) => course.assignments, {
    onDelete: 'CASCADE',
  })
  course!: Course;

  @ManyToMany(() => Student, (student) => student.assignment, {
    cascade: true,
  })
  @JoinTable()
  student!: Student[];
}
