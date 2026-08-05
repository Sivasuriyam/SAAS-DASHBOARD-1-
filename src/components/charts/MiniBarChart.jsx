import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";

export default function MiniBarChart({ data, highlightIndex = 1 }) {
  return (
    <ResponsiveContainer width="100%" height={140}>
      <BarChart data={data} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#92929D", fontSize: 11 }}
        />
        <Tooltip
          cursor={{ fill: "transparent" }}
          content={({ active, payload }) =>
            active && payload?.length ? (
              <div className="bg-ink-900 text-white text-[11px] px-2 py-1 rounded-lg">
                {payload[0].value}
              </div>
            ) : null
          }
        />
        <Bar dataKey="value" radius={[6, 6, 6, 6]} barSize={14}>
          {data.map((_, i) => (
            <Cell key={i} fill={i === highlightIndex ? "#FF8F6B" : "#FFE3D8"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
