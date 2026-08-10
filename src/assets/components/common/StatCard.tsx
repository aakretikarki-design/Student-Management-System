interface StatCardProps {
  label: string;
  value: string | number;
  tone?: "default" | "success" | "warning";
}

function StatCard({ label, value, tone = "default" }: StatCardProps) {
  const toneStyles = {
    default: "border-slate-200 bg-slate-50 text-slate-900",
    success: "border-emerald-100 bg-emerald-50 text-emerald-700",
    warning: "border-amber-100 bg-amber-50 text-amber-700",
  };

  return (
    <div className={`rounded-2xl border p-4 ${toneStyles[tone]}`}>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}

export default StatCard;
