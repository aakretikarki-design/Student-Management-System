import { useNavigate } from "react-router-dom";
import {
  FaGraduationCap,
  FaUsers,
  FaSearch,
  FaPencilAlt,
  FaFileAlt,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";
import FeatureCard from "../components/common/FeatureCard";

function HomePage(){
  const navigate = useNavigate();

  const features = [
    {
      title: "Student Records",
      description: "Add, edit, and manage each student profile with confidence.",
      icon: FaUsers,
      accent: "bg-blue-100 text-blue-600",
    },
    {
      title: "Smart Reports",
      description: "Review student information through a polished report view.",
      icon: FaFileAlt,
      accent: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Instant Search",
      description: "Find the right student quickly using flexible search filters.",
      icon: FaSearch,
      accent: "bg-amber-100 text-amber-600",
    },
    {
      title: "Edit & Update",
      description: "Keep records accurate with fast update workflows.",
      icon: FaPencilAlt,
      accent: "bg-violet-100 text-violet-600",
    },
  ];

  return(
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_35%),linear-gradient(135deg,#f8fbff_0%,#f5f7ff_100%)]">
      <div className="mx-auto flex max-w-7xl flex-col px-6 py-12 sm:py-16 lg:px-8">
        <div className="overflow-hidden rounded-4xl border border-slate-200/70 bg-white/80 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur md:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                <FaStar size={16} />
                Modern Student Experience
              </div>
              <div className="mb-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <FaGraduationCap size={56} className="text-blue-700" />
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Student Management System
                </h1>
              </div>
              <p className="mx-auto mb-6 max-w-2xl text-lg text-slate-600 sm:text-xl lg:mx-0">
                Organize, manage, search, and report student information through a polished and intuitive dashboard.
              </p>
              <div className="mb-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">Organize</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">Manage</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">Search</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">Report</span>
              </div>
              <button
                onClick={() => navigate("/students/table")}
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3 text-base font-semibold text-white transition duration-200 hover:bg-blue-700 hover:scale-[1.02]"
              >
                Enter Dashboard <FaArrowRight size={18} />
              </button>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.25)]">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Today’s overview</p>
                  <h2 className="text-2xl font-semibold">Student hub</h2>
                </div>
                <div className="rounded-full bg-white/10 p-2">
                  <FaGraduationCap size={24} />
                </div>
              </div>
              <div className="space-y-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm text-slate-300">Active records</p>
                  <p className="mt-1 text-3xl font-bold">100+</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm text-slate-300">Fast updates</p>
                  <p className="mt-1 text-3xl font-bold">Live</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={Icon}
                accent={feature.accent}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default HomePage;