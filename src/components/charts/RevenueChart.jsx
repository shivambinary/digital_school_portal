import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", revenue: 9.2 },
  { month: "Feb", revenue: 10.4 },
  { month: "Mar", revenue: 11.2 },
  { month: "Apr", revenue: 12.8 },
];

function RevenueChart() {
  return (
    <div className="card h-[350px]">
      <h2 className="text-xl font-bold mb-4">Revenue Trend</h2>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#16a34a"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;