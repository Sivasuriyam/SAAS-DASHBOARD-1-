import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white rounded-xl px-3.5 py-2.5 shadow-pop text-xs">
      <p className="text-ink-300 mb-0.5">Sales</p>
      <p className="font-bold text-sm">{payload[0].value.toLocaleString()}</p>
    </div>
  );
}

export default function ReportsLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="reportsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#605BFF" stopOpacity={0.18} />
            <stop offset="100%" stopColor="#605BFF" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="reportsStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5B93FF" />
            <stop offset="100%" stopColor="#FF6BCB" />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#EEF0F5" />
        <XAxis
          dataKey="time"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#92929D", fontSize: 12 }}
          dy={8}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#92929D", fontSize: 12 }}
          width={32}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#C4C4D0", strokeDasharray: "4 4" }} />
        <Area
          type="monotone"
          dataKey="value"
          stroke="url(#reportsStroke)"
          strokeWidth={3}
          fill="url(#reportsFill)"
          dot={{ r: 4, strokeWidth: 2, stroke: "#fff", fill: "#605BFF" }}
          activeDot={{ r: 6 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
