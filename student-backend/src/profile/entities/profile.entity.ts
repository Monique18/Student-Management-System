import { Student } from "../../student/entities/student.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('profiles')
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

    @CreateDateColumn()
    createdAt!:Date;

    @UpdateDateColumn()
    updatedAt!:Date;


}
