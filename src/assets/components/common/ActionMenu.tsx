import { FaEllipsisV } from "react-icons/fa";
import type { Student } from "../../type/Student";
import Button from "./Button.tsx";
import {useEffect, useRef} from "react";

interface ActionMenuProps {
    student: Student;
    open: boolean;
    onToggleStatus: (id: string) => void;
    onToggle: () => void;
    onView: (student: Student) => void;
    onEdit: (student: Student) => void;
    onDelete: (id: string) => void;
}

function ActionMenu({
    student,
    open,
    onToggleStatus,
    onToggle,
    onView,
    onEdit,
    onDelete,
}: ActionMenuProps) {

    const menuRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                if(open) {
                    onToggle();
                }
            }
        }
    
    document.addEventListener("mousedown", handleClickOutside);
    return()=> {
        document.removeEventListener("mousedown", handleClickOutside);
    }
    },[open,onToggle]);
    return (
        <div ref={menuRef} className="flex items-start relative gap-2">
            <button
                onClick={onToggle}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                aria-expanded={open}
                aria-label="Open actions"
            >
                <FaEllipsisV className="text-sm" />
            </button>

            {open && (
                <div className="flex flex-col gap-2 absolute right-0 left-10 top-0 z-1000 mt-2  overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_16px_40px_rgba(15,23,42,0.12)] backdrop-blur">
                   
                    <Button variant="ghost" onClick={() => {
                        onView(student);
                        onToggle();
                    }}>
                        View
                    </Button>
                    
                    <Button variant="ghost" onClick={() => {
                        onEdit(student);
                        onToggle();
                    }}>
                        Edit
                    </Button>

                    <Button variant="ghost" onClick={() => {
                        onToggleStatus(student.id);
                        onToggle();
                    }}>
                        {student.status === "Active" ? "Deactivate" : "Activate"}
                    </Button>

                    <Button variant="danger" onClick={() => {
                        onDelete(student.id);
                        onToggle();
                    }}>Delete </Button>     
                </div>
            )}
        </div>
    );
}


export default ActionMenu;