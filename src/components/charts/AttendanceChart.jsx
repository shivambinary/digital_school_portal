import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { attendanceData } from "../../data/students";

function AttendanceChart() {
  return (
    <div className="card h-[350px]">
      <h2 className="text-xl font-bold mb-4">Attendance Trend</h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={attendanceData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="attendance" stroke="#2563eb" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AttendanceChart;