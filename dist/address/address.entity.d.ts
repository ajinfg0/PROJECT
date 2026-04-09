import { Student } from '../student/student.entity';
export declare class Address {
    addressId: number;
    student: Student;
    addressType: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
}
