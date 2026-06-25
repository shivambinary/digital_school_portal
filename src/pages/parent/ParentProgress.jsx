import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import PerformanceChart from "../../components/charts/PerformanceChart";
function ParentProgress() {
  const menuItems = [
    { label: "Dashboard", path: "/parent" },
    { label: "Fees", path: "/parent/fees" },
    { label: "Progress", path: "/parent/progress" },
    { label: "Transport", path: "/parent/transport" },
    { label: "Events", path: "/parent/events" },
    { label: "Notices", path: "/parent/notices" },
  ];

  return (
    <DashboardLayout title="Progress" menuItems={menuItems}>
      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Overall Score" value="92%" color="text-blue-600" />
        <MetricCard title="Attendance" value="94%" color="text-green-600" />
        <MetricCard title="Rank" value="5" color="text-purple-600" />
        <MetricCard title="GPA" value="8.7" color="text-orange-600" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Subject Scores</h2>
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl">Math - 91%</div>
            <div className="bg-slate-50 p-3 rounded-xl">Science - 88%</div>
            <div className="bg-slate-50 p-3 rounded-xl">English - 95%</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <PerformanceChart />
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Teacher Remarks</h2>
            <div className="bg-green-50 p-4 rounded-xl">
              Excellent progress. Needs slightly more focus in Science.
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ParentProgress;