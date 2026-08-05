import { ChevronDown, Calendar } from "lucide-react";

export default function DatePill({ label }) {
  return (
    <button className="flex items-center gap-2 bg-surface-card border border-surface-border rounded-xl px-4 py-2.5 text-sm text-ink-700 font-medium hover:border-primary-200 transition-colors">
      <Calendar size={15} className="text-ink-400" />
      {label}
      <ChevronDown size={14} className="text-ink-400" />
    </button>
  );
}
