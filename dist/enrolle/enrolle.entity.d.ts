import { Student } from '../student/student.entity';
import { Course } from '../course/course.entity';
export declare class Enrollment {
    enrollId: number;
    student: Student;
    course: Course;
    enrollDate: Date;
    status: string;
}
