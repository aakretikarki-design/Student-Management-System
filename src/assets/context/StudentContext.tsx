import {createContext, useContext, useState, useEffect} from "react";
import { toast } from "react-toastify";
import type { Student } from "../type/Student";


interface StudentContextType{
    students: Student[];
    editingStudent : Student | null;

    handleAddStudent: (student: Student) => void;
    handleUpdateStudent:(student: Student)=> void;
    handleDeleteStudent : (id : string)=> void;
    handleEditStudent:(student : Student | null) => void;
    handleToggleStatus: (id: string) => void;
}
export const StudentContext = createContext<StudentContextType | null>(null);
interface StudentProviderProps{
    children: React.ReactNode;
}

const STORAGE_KEY = "student-management-data";

export function StudentProvider({children,}:StudentProviderProps){
    const [students, setStudents] = useState<Student[]>(() => {
        if (typeof window === "undefined") return [];

        try {
            const savedStudents = window.localStorage.getItem(STORAGE_KEY);
            return savedStudents ? JSON.parse(savedStudents) as Student[] : [];
        } catch {
            return [];
        }
    });
    const [editingStudent, setEditingStudent] = useState<Student|null>(null);


    useEffect(() => {
        if (typeof window !== "undefined") {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
        }
    }, [students]);
    function handleAddStudent(student:Student){
        const idExists = students.some((s)=> s.id=== student.id);
        if(idExists){
            toast.error("Student ID already exists.");
            return;
        }
        const emailExists = students.some((s)=>s.email === student.email );
        if(emailExists){
          toast.error("This email is already used.");
          return;
        }
         const  constactExists = students.some((s)=> s.contact === student.contact);
        if (constactExists){
          toast.error("This contact number is already used.");
          return;
        }
        setStudents((prevStudent)=>[
          ...prevStudent,
          student
        ]);
        toast.success("Student added successfully!");
    }
    
    function handleUpdateStudent(updatedStudent:Student){
        setStudents((prevStudents)=>
        prevStudents.map((student)=> 
            student.id === updatedStudent.id ? updatedStudent : student));
        setEditingStudent(null)
        // toast.success("Student updated successfully!");
    }
    function handleDeleteStudent(id:string){
        setStudents((prevStudent)=>
            prevStudent.filter((student)=>student.id!==id));
        toast.info("Student deleted successfully.");
    }
    function handleToggleStatus(id:string){
        setStudents((prevStudents)=>
            prevStudents.map((student)=>
                student.id === id ? {...student, status: student.status === "Active" ? "Inactive" : "Active"} : student
            )
        );
    }
    function handleEditStudent(student: Student | null){
        setEditingStudent(student);
    }
    return(
        
        <StudentContext.Provider 
            value={{
                students,
                editingStudent,

                handleAddStudent,
                handleUpdateStudent,
                handleDeleteStudent,
                handleEditStudent,
                handleToggleStatus,
            }}        
        >
            {children}
        </StudentContext.Provider>
    );
}
export function useStudent(){
    const context = useContext(StudentContext);
    if(!context){
        throw new Error("useStudent must be inside StudentProvider");
    }
    return context;
}