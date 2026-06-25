import { FaUserGraduate } from "react-icons/fa";
function MetricCard({ title, value, color, trend = null }) {
  return (

    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-xl transition">
      <p className="text-slate-500 text-sm font-medium">{title}</p>


      <div className="flex justify-between items-center mt-5">
        <h2 className={`text-4xl font-bold ${color}`}>{value}</h2>

        {trend && (
          <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
            {trend}
          </div>
        )}
      </div>
    </div>
  );
}

export default MetricCard;