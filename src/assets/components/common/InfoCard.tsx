interface InfoCardProps {
  label: string;
  value: string | number;
  fullWidth?: boolean;
}

function InfoCard({ label, value, fullWidth = false }: InfoCardProps) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-slate-50 p-4 ${fullWidth ? "md:col-span-2" : ""}`}>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-base font-medium text-slate-800">{value}</p>
    </div>
  );
}

export default InfoCard;
