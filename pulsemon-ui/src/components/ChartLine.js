// src/components/ChartLine.js
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function ChartLine({ data, dataKey, label, color }) {
  return (
    <ResponsiveContainer width="100%" minHeight={230}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey={dataKey} stroke={color || "#1976d2"} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
