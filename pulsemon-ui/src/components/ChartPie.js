// src/components/ChartPie.js
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#1976d2", "#43a047", "#e53935", "#ffb300", "#bdbdbd"];

export default function ChartPie({ data, dataKey, nameKey, label }) {
  return (
    <ResponsiveContainer width="100%" minHeight={230}>
      <PieChart>
        <Pie
          data={data}
          dataKey={dataKey}
          nameKey={nameKey}
          cx="50%"
          cy="50%"
          outerRadius={70}
          fill="#1976d2"
          label
        >
          {data.map((entry, idx) => (
            <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
