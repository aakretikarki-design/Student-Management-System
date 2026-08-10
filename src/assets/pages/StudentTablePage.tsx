import {useState, useEffect} from "react";
import SearchBar from "../components/SearchBar";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";
import {useStudent} from "../context/StudentContext";
import { useNavigate } from "react-router-dom";
import type { Student } from "../type/Student";
import PageHeader from "../components/common/PageHeader";
import StatCard from "../components/common/StatCard";


function StudentTablePage(){

    const {
        students,
        editingStudent,
        handleAddStudent,
        handleDeleteStudent,
        handleEditStudent,
        handleUpdateStudent,
        handleToggleStatus,
    } = useStudent();
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("id-asc");
    const [isModalOpen, setIsModalOpen] = useState(false);
    useEffect(() => {

}, [editingStudent]);
    function onSearch(){
        const searchTerm = search.trim().toLowerCase();
        const student = students.find(
            (student)=>student.id.toLowerCase() === searchTerm || student.name.toLowerCase().includes(searchTerm) || student.email.toLowerCase().includes(searchTerm)
        );
        if(!student){
            alert("Student not found");
            return;
        }
  
        navigate(`/students/${student.id}`);
    }

    function onEdit(student:Student){
        handleEditStudent(student);
        setIsModalOpen(true);
    }

    function openAddModal(){
        handleEditStudent(null);
        setIsModalOpen(true);
    }

    function closeModal(){
        handleEditStudent(null);
        setIsModalOpen(false);
    }

    const normalizedSearch = search.trim().toLowerCase();
    const filteredStudents = [...students]
        .sort((a,b) => {
            switch(sortBy){
                case "id-asc":
                    return Number(a.id)-Number(b.id);
                case "id-desc":
                    return Number(b.id)-Number(a.id);
                case "name-asc":
                    return a.name.localeCompare(b.name);
                case "name-desc":
                    return b.name.localeCompare(a.name);
                case "grade-asc":
                    return Number(a.grade)-Number(b.grade);
                case "grade-desc":
                    return Number(b.grade)-Number(a.grade);
                default:
                    return 0;
            }
        })
        .filter((student) => {
            if(!normalizedSearch){
                return true;
            }

            return [student.id, student.name, student.grade, student.dob, student.gender, student.contact, student.email]
                .some((value) => value.toString().toLowerCase().includes(normalizedSearch));
        });
 
    const activeCount = students.filter((student) => student.status === "Active").length;
    const inactiveCount = students.length - activeCount;

    return(
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <PageHeader
                title="Student Table"
                subtitle="Manage students, filter records, and sort data instantly."
                actions={
                    <>
                        <SearchBar 
                            search={search} 
                            setSearch={setSearch}
                            onSearch={onSearch}
                        />
                        <button onClick={openAddModal} className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700">
                            + Add Student
                        </button>
                        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                            <label className="text-sm font-semibold text-slate-600">Sort By:</label>
                            <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500">
                                <option value="id-asc">ID ↑</option>
                                <option value="id-desc">ID ↓</option>
                                <option value="name-asc">Name A-Z</option>
                                <option value="name-desc">Name Z-A</option>
                                <option value="grade-asc">Grade Low-High</option>
                                <option value="grade-desc">Grade High-low</option>
                            </select>
                        </div>
                    </>
                }
            />

            <div className="mb-6 mt-6 grid gap-4 md:grid-cols-3">
                <StatCard label="Total Students" value={students.length} />
                <StatCard label="Active" value={activeCount} tone="success" />
                <StatCard label="Inactive" value={inactiveCount} tone="warning" />
            </div>

            <StudentTable 
                students={filteredStudents}
                search={search}
                onDeleteStudent={handleDeleteStudent}
                onEditStudent={onEdit}
                onViewStudent={(student) => navigate(`/students/${student.id}`)}
                onToggleStatus={handleToggleStatus}
            />

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl">
                    <div className="w-full max-w-2xl max-h-[70%] overflow-y-scroll rounded-2xl  ">
                        <StudentForm
                            onAddStudent={handleAddStudent}
                            onUpdateStudent={handleUpdateStudent}
                            editingStudent={editingStudent}
                            onClose={closeModal}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
export default StudentTablePage;