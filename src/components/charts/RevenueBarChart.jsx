import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white rounded-xl px-3.5 py-2.5 shadow-pop text-xs">
      <p className="text-ink-300 mb-0.5">{label}</p>
      <p className="font-bold text-sm">${payload[0].value.toLocaleString()}</p>
    </div>
  );
}

export default function RevenueBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }} barCategoryGap="32%">
        <CartesianGrid vertical={false} stroke="#EEF0F5" />
        <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#92929D", fontSize: 12 }} />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#92929D", fontSize: 12 }}
          width={44}
          tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : v)}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F0EFFF" }} />
        <Bar dataKey="value" radius={[8, 8, 8, 8]} fill="#605BFF" maxBarSize={38} />
      </BarChart>
    </ResponsiveContainer>
  );
}
