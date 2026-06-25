import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { subject: "Math", score: 91 },
  { subject: "Science", score: 88 },
  { subject: "English", score: 95 },
  { subject: "CS", score: 97 },
];

function PerformanceChart() {
  return (
    <div className="card h-[350px]">
      <h2 className="text-xl font-bold mb-4">Academic Performance</h2>

      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data}>
          <XAxis dataKey="subject" />
          <YAxis domain={[70, 100]} />
          <Tooltip />
          <Bar dataKey="score" fill="#2563eb" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceChart;