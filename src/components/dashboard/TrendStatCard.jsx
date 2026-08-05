import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import Card from "../ui/Card";

export default function TrendStatCard({ label, value, change, up }) {
  return (
    <Card>
      <p className="text-xs text-ink-400 mb-2">{label}</p>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-extrabold text-ink-900">{value}</span>
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
            up ? "bg-success-bg text-success-text" : "bg-danger-bg text-danger-text"
          }`}
        >
          {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {change}
        </span>
      </div>
    </Card>
  );
}
