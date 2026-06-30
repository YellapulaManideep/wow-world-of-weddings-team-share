interface StatsCardProps {
  title: string;
  value: string;
  accent: 'emerald' | 'sky' | 'amber' | 'rose' | 'slate';
  description?: string;
}

const accentStyles: Record<string, string> = {
  emerald: 'bg-emerald-50 text-emerald-700',
  sky: 'bg-sky-50 text-sky-700',
  amber: 'bg-amber-50 text-amber-700',
  rose: 'bg-rose-50 text-rose-700',
  slate: 'bg-slate-50 text-slate-700',
};

export default function StatsCard({ title, value, accent, description }: StatsCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md overflow-hidden">
      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400 whitespace-normal break-words">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
        </div>
        <div className={`inline-flex items-center justify-center rounded-3xl px-4 py-3 text-sm font-semibold ${accentStyles[accent]}`}>
          {description ?? title}
        </div>
      </div>
    </div>
  );
}
