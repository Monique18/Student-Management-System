import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialCreateTables1778220247303 implements MigrationInterface {
    name = 'InitialCreateTables1778220247303'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`users\` (\`id\` varchar(36) NOT NULL, \`name\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, \`role\` enum ('admin', 'teacher', 'student') NOT NULL DEFAULT 'student', \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_97672ac88f789774dd47f7c8be\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`profiles\` (\`id\` varchar(36) NOT NULL, \`bio\` longtext NULL, \`avatarUrl\` varchar(255) NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`studentId\` varchar(36) NULL, UNIQUE INDEX \`REL_4fe6e2b3c3357ed1465337447b\` (\`studentId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Assignments\` (\`id\` varchar(36) NOT NULL, \`title\` varchar(255) NOT NULL, \`dueDate\` date NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`courseId\` varchar(36) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Courses\` (\`id\` varchar(36) NOT NULL, \`title\` varchar(255) NOT NULL, \`code\` varchar(255) NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_ab05d0da84e517c2a9f85b99a7\` (\`code\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`students\` (\`id\` varchar(36) NOT NULL, \`name\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` datetime(6) NULL, UNIQUE INDEX \`IDX_25985d58c714a4a427ced57507\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`assignments_students_students\` (\`assignmentsId\` varchar(36) NOT NULL, \`studentsId\` varchar(36) NOT NULL, INDEX \`IDX_af8d60970883cb9b7cc4466a04\` (\`assignmentsId\`), INDEX \`IDX_d07b2cd80c24fb4c50a4652f8d\` (\`studentsId\`), PRIMARY KEY (\`assignmentsId\`, \`studentsId\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`student_courses\` (\`studentId\` varchar(36) NOT NULL, \`courseId\` varchar(36) NOT NULL, INDEX \`IDX_97e78723f12bbc5d38b67e2255\` (\`studentId\`), INDEX \`IDX_801abb5c5b08ec370fe7baa4de\` (\`courseId\`), PRIMARY KEY (\`studentId\`, \`courseId\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`profiles\` ADD CONSTRAINT \`FK_4fe6e2b3c3357ed1465337447b5\` FOREIGN KEY (\`studentId\`) REFERENCES \`students\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Assignments\` ADD CONSTRAINT \`FK_71de4d05a516ae78764eae14a93\` FOREIGN KEY (\`courseId\`) REFERENCES \`Courses\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`assignments_students_students\` ADD CONSTRAINT \`FK_af8d60970883cb9b7cc4466a044\` FOREIGN KEY (\`assignmentsId\`) REFERENCES \`Assignments\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`assignments_students_students\` ADD CONSTRAINT \`FK_d07b2cd80c24fb4c50a4652f8d8\` FOREIGN KEY (\`studentsId\`) REFERENCES \`students\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`student_courses\` ADD CONSTRAINT \`FK_97e78723f12bbc5d38b67e22552\` FOREIGN KEY (\`studentId\`) REFERENCES \`students\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`student_courses\` ADD CONSTRAINT \`FK_801abb5c5b08ec370fe7baa4de4\` FOREIGN KEY (\`courseId\`) REFERENCES \`Courses\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`student_courses\` DROP FOREIGN KEY \`FK_801abb5c5b08ec370fe7baa4de4\``);
        await queryRunner.query(`ALTER TABLE \`student_courses\` DROP FOREIGN KEY \`FK_97e78723f12bbc5d38b67e22552\``);
        await queryRunner.query(`ALTER TABLE \`assignments_students_students\` DROP FOREIGN KEY \`FK_d07b2cd80c24fb4c50a4652f8d8\``);
        await queryRunner.query(`ALTER TABLE \`assignments_students_students\` DROP FOREIGN KEY \`FK_af8d60970883cb9b7cc4466a044\``);
        await queryRunner.query(`ALTER TABLE \`Assignments\` DROP FOREIGN KEY \`FK_71de4d05a516ae78764eae14a93\``);
        await queryRunner.query(`ALTER TABLE \`profiles\` DROP FOREIGN KEY \`FK_4fe6e2b3c3357ed1465337447b5\``);
        await queryRunner.query(`DROP INDEX \`IDX_801abb5c5b08ec370fe7baa4de\` ON \`student_courses\``);
        await queryRunner.query(`DROP INDEX \`IDX_97e78723f12bbc5d38b67e2255\` ON \`student_courses\``);
        await queryRunner.query(`DROP TABLE \`student_courses\``);
        await queryRunner.query(`DROP INDEX \`IDX_d07b2cd80c24fb4c50a4652f8d\` ON \`assignments_students_students\``);
        await queryRunner.query(`DROP INDEX \`IDX_af8d60970883cb9b7cc4466a04\` ON \`assignments_students_students\``);
        await queryRunner.query(`DROP TABLE \`assignments_students_students\``);
        await queryRunner.query(`DROP INDEX \`IDX_25985d58c714a4a427ced57507\` ON \`students\``);
        await queryRunner.query(`DROP TABLE \`students\``);
        await queryRunner.query(`DROP INDEX \`IDX_ab05d0da84e517c2a9f85b99a7\` ON \`Courses\``);
        await queryRunner.query(`DROP TABLE \`Courses\``);
        await queryRunner.query(`DROP TABLE \`Assignments\``);
        await queryRunner.query(`DROP INDEX \`REL_4fe6e2b3c3357ed1465337447b\` ON \`profiles\``);
        await queryRunner.query(`DROP TABLE \`profiles\``);
        await queryRunner.query(`DROP INDEX \`IDX_97672ac88f789774dd47f7c8be\` ON \`users\``);
        await queryRunner.query(`DROP TABLE \`users\``);
    }

}
