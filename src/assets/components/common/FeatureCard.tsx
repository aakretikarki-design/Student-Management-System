import type { ElementType } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ElementType;
  accent: string;
}

function FeatureCard({ title, description, icon: Icon, accent }: FeatureCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.10)]">
      <div className={`mb-4 inline-flex rounded-2xl p-3 ${accent}`}>
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}

export default FeatureCard;
