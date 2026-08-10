import { useStudent } from "../context/StudentContext";

function ReportPage() {
    const { students } = useStudent();

    const activeCount = students.filter((student) => student.status === "Active").length;
    const inactiveCount = students.length - activeCount;
    const averageGrade = students.length
        ? (
            students.reduce((sum, student) => sum + Number(student.grade || 0), 0) / students.length
          ).toFixed(1)
        : "0.0";

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Reports</p>
                        <h1 className="mt-2 text-3xl font-bold text-slate-900">Student insights</h1>
                        <p className="mt-2 text-sm text-slate-500">Monitor overall status and academic progress with a simple overview.</p>
                    </div>
                    <div className="rounded-2xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700">
                        {students.length} students tracked
                    </div>
                </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-sm text-slate-500">Active students</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">{activeCount}</p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                    <p className="text-sm text-emerald-600">Inactive students</p>
                    <p className="mt-2 text-3xl font-semibold text-emerald-700">{inactiveCount}</p>
                </div>
                <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5">
                    <p className="text-sm text-violet-600">Average grade</p>
                    <p className="mt-2 text-3xl font-semibold text-violet-700">{averageGrade}</p>
                </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-xl font-semibold text-slate-800">Quick guidance</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    <li>• Use the student table to review records and update details quickly.</li>
                    <li>• Keep the status of active students updated to maintain accurate reporting.</li>
                    <li>• Review student grades regularly to spot trends and follow up when needed.</li>
                </ul>
            </div>
        </div>
    );
}

export default ReportPage;