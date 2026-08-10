import type{Student} from "../type/Student"
import ActionMenu from "./common/ActionMenu";
import StatusBadge from "./common/StatusBadge";
import { useState } from "react";

interface StudentTableProps{
    students : Student[];
    search: string;
    onDeleteStudent: (id: string)=>void;
    onEditStudent: (Student: Student)=> void;
    onViewStudent: (student: Student)=> void;
    onToggleStatus: (id: string) => void;
}


function StudentTable({students,search,onDeleteStudent,onEditStudent,onViewStudent,onToggleStatus}:StudentTableProps){
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const normalizedSearch = search.trim().toLowerCase();
    const filteredStudents = students.filter((student) => {
        if (!normalizedSearch) {
            return true;
        }

        return [student.id, student.name, student.grade, student.dob, student.gender, student.contact, student.email]
            .some((value) => value.toString().toLowerCase().includes(normalizedSearch));
    });
    function handleToggleMenu(id: string) {
        setOpenMenuId((prevOpenMenuId) => (prevOpenMenuId === id ? null : id));
    }
    return(
        <div className=" rounded-3xl border border-slate-200 bg-white shadow-sm">
            {filteredStudents.length > 0 ? (
                <div className="overflow-x-auto ">
                    <div className="min-w-max">
                        <div className="grid grid-cols-[90px_1fr_80px_100px_100px_140px_220px_200px] gap-5 bg-slate-100 p-4 text-sm font-semibold text-slate-700">
                            <div>ID</div>
                            <div>Name</div>
                            <div>Grade</div>
                            <div>Status</div>
                            <div>Gender</div>
                            <div>Contact</div>
                            <div>Email</div>
                            <div>Actions</div>
                        </div>
                        {filteredStudents.map((student)=>(
                            <div key={student.id} className="grid grid-cols-[90px_1fr_80px_100px_100px_140px_220px_200px]  items-center gap-5 border-t border-slate-200 p-4 text-sm text-slate-600 hover:bg-slate-50">
                                <div className="font-medium text-slate-800">{student.id}</div>
                                <div>{student.name}</div>
                                <div>{student.grade}</div>
                                <div><StatusBadge status={student.status}/></div>
                                <div>{student.gender}</div>
                                <div>{student.contact}</div>
                                <div>{student.email}</div>
                                
                                <div className="px-3">

                                    <ActionMenu
                                        student={student}
                                        open={openMenuId === student.id}
                                        onToggle={() => handleToggleMenu(student.id)}
                                        onView={onViewStudent}
                                        onEdit={onEditStudent}
                                        onToggleStatus={onToggleStatus}
                                        onDelete={onDeleteStudent}
                                    />
                                </div>
            
                            </div>
                        ))} 
                    </div>
                </div>
            ) : (
                <p className={search !== "" ? "py-10 text-center text-red-600" : "py-10 text-center text-slate-500"}>
                    {search !== "" ? "Student not found." : "No students added yet."}
                </p>
            )}
        </div>
    );
}
export default StudentTable