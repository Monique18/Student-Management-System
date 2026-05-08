import { Profile } from "../../profile/entities/profile.entity";
import { Course } from "../../course/entities/course.entity";
import { Assignment } from "../../assignment/entities/assignment.entity";
import { Column, Entity, OneToOne,
     ManyToMany, PrimaryGeneratedColumn, DeleteDateColumn, CreateDateColumn, UpdateDateColumn, 
     JoinTable} from "typeorm";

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

    @ManyToMany(() => Course, (course) => course.students)
    @JoinTable({
        name: 'student_courses',
        joinColumn: {
            name: 'studentId',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'courseId',
            referencedColumnName: 'id'
        },
      
    })
    courses!: Course[];

    @ManyToMany(() => Assignment, (assignment)=> assignment.students)
    assignments!: Assignment[];

    //creating timestamps
    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!:Date;

    //adding a deletedAt column in the student table
    @DeleteDateColumn({nullable: true})
    deletedAt?: Date;

}
