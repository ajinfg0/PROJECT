import { Enrollment } from '../enrolle/enrolle.entity';
export declare class Fees {
    feesId: number;
    enrollment: Enrollment;
    amountPaid: number;
    paymentDate: Date;
    paymentMode: string;
    transactionId: string;
    paymentStatus: string;
}
