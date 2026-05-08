import { Column,ManyToMany, ManyToOne, Entity, JoinTable, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Course } from "../../course/entities/course.entity";
import { Student } from "../../student/entities/student.entity";

@Entity('Assignments')
export class Assignment {
    @PrimaryGeneratedColumn( "uuid")
    id!:string;

    @Column()
    title!: string;

    @Column({type: 'date'})
    dueDate!: string;

@ManyToOne(() => Course, (course) => course.assignments, {
    nullable: false,  //every assignment must belong to a course
    onDelete: 'CASCADE',   //when a course gets deleted, its assignments must also get deleted 
  })
  course!: Course;

  @ManyToMany(() => Student, (student) => student.assignments, {
    cascade: true,
  })
  @JoinTable()
  students!: Student[];

  @CreateDateColumn()
  createdAt!:Date;

  @UpdateDateColumn()
  updatedAt!:Date;
}
