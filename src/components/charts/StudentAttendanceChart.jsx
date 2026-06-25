import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", attendance: 92 },
  { month: "Feb", attendance: 94 },
  { month: "Mar", attendance: 96 },
  { month: "Apr", attendance: 93 },
  { month: "May", attendance: 95 },
];

function StudentAttendanceChart() {
  return (
    <div className="card h-[350px]">
      <h2 className="text-xl font-bold mb-4">Attendance Trend</h2>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis domain={[85, 100]} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="attendance"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StudentAttendanceChart;