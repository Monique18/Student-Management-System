import { Student } from "src/student/entities/student.entity";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Profile {
    @PrimaryGeneratedColumn("uuid")
    id!:string;

    @Column({type:'longtext', nullable: true})
    bio!:string;

    @Column({nullable:true})
    avatarUrl!:string;

    //One student can have one profile
    @OneToOne(() => Student, (student) => student.profile, {
        onDelete: 'CASCADE'
    })
    @JoinColumn()
    student!: Student;


}
