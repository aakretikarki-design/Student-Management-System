
import { z } from "zod";

const today = new Date();

const threeYearsAgo = new Date();
threeYearsAgo.setFullYear(today.getFullYear() - 3);

export const studentSchema = z.object({
    id: z.string().min(1, "Student ID is required"),

    name: z.string().min(3, "Name must be at least 3 characters"),


    grade: z.string().min(1, "Grade is required"),

    dob: z
        .string()
        .min(1, "Date of birth is required")
        .refine(
            (value) => new Date(value) <= threeYearsAgo,
            {
                message: "Student must be at least 3 years old",
            }
        ),

    gender: z.string().min(1, "Please select a gender"),

    contact: z
        .string()
        .regex(/^\d{10}$/, "Contact number is invalid"),

    email: z.string().email("Invalid email address"),

    address: z.string().min(1, "Address is required"),

    enrollmentDate: z
        .string()
        .min(1, "Enrollment date is required")
        .refine(
            (value) => new Date(value) <= today,
            {
                message: "Enrollment date cannot be in the future",
            }
        ),

    status: z.enum(["Active", "Inactive"]),

    avatar:z.string().min(1,"Photo is required"),
});