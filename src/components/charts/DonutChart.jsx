import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function DonutChart({ data, centerLabel, centerValue, size = 220 }) {
  return (
    <div className="relative" style={{ width: "100%", height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="68%"
            outerRadius="100%"
            paddingAngle={3}
            stroke="none"
            startAngle={90}
            endAngle={-270}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-2xl font-extrabold text-ink-900">{centerValue}</span>
        <span className="text-xs text-ink-400 mt-0.5">{centerLabel}</span>
      </div>
    </div>
  );
}
