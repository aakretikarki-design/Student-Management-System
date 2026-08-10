export interface Student{
    id: string;
    name: string;

    grade: string;
    dob: string;
    gender: string;
    contact: string;
    email: string;
    address: string;
    enrollmentDate: string;
    status: "Active" | "Inactive";
    avatar: string;
}