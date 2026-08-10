import { useNavigate, useParams } from "react-router-dom";
import { useStudent } from "../context/StudentContext";
import InfoCard from "../components/common/InfoCard";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button.tsx";
import StatusBadge from "../components/common/StatusBadge.tsx";

function StudentDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { students } = useStudent();
  const navigate = useNavigate();

  const student = students.find((item) => item.id === id);

  if (!student) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <EmptyState
          title="Student not found."
          description="The requested student profile could not be located."
          action={
            <button
              onClick={() => navigate("/students/table")}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white"
            >
              Back to table
            </button>
          }
          tone="danger"
        />
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-8 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <img src={student.avatar} alt="Student's Photo" className="h-24 w-24 rounded-full" />
              </div>
              <div>
                <h2 className="mt-2 text-3xl font-bold">{student.name}</h2>
                <div>
                  <p className="mt-1 text-sm font-medium text-blue-100">
                    Student ID: {student.id}
                  </p>
                  <div className="flex items-center gap-3">
                    <p className="mt-1 text-sm font-medium text-blue-100">
                      Grade : {student.grade}
                    </p>
                  <StatusBadge status={student.status} />
                  </div>
                  <p className="mt-1 text-sm hover:underline text-slate-200">{student.email}</p>                                    
                </div>
              </div>
            </div>
            <div className="">
              <Button variant="primary"  >
                  Edit
                </Button>           
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">

          <section>
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                  Personal Information
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <InfoCard label="Date of Birth" value={student.dob} />
                <InfoCard label="Gender" value={student.gender} />
                <InfoCard label="Address" value={student.address} />                
              </div>
          </section>
   
          <section>
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                Academic Information
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <InfoCard label="Student ID" value={student.id} />
                <InfoCard label="Grade" value={student.grade} />
                <InfoCard label="Enrollment Date" value={student.enrollmentDate} />
                <InfoCard label="Status" value={student.status} />
              </div>
          </section>
              
          <section>
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                  Contact Information
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <InfoCard label="Email" value={student.email} />
                <InfoCard label="Contact" value={student.contact} />
              </div>
          </section>

      </div>

        <div className="flex justify-end border-t border-slate-200 px-8 py-6">
          <button
            onClick={() => navigate("/students/table")}
            className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Back to Table
          </button>
        </div>
      </div>
    </div>
   
  );
};

export default StudentDetailsPage;
