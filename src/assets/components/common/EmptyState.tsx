import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  tone?: "default" | "danger";
}

function EmptyState({ title, description, action, tone = "default" }: EmptyStateProps) {
  const toneStyles = {
    default: "text-slate-500",
    danger: "text-red-600",
  };

  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
      <p className={`text-lg font-semibold ${toneStyles[tone]}`}>{title}</p>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

export default EmptyState;
