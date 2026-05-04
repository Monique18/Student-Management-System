export class CreateAssignmentDto {
    title!: string;
    dueDate!: string;
    courseId!: string;
    studentIds?: string [];
}
