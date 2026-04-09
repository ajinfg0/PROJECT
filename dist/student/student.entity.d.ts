import { Enrollment } from '../enrolle/enrolle.entity';
import { Address } from '../address/address.entity';
export declare class Student {
    id: number;
    studentName: string;
    age: number;
    DOB: Date;
    gender: string;
    phone: string;
    email: string;
    admissionDate: Date;
    photo: string;
    studentId: string;
    enrollments: Enrollment[];
    addresses: Address[];
}
