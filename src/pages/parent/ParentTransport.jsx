import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";

function ParentTransport() {
  const menuItems = [
    { label: "Dashboard", path: "/parent" },
    { label: "Fees", path: "/parent/fees" },
    { label: "Progress", path: "/parent/progress" },
    { label: "Transport", path: "/parent/transport" },
    { label: "Events", path: "/parent/events" },
    { label: "Notices", path: "/parent/notices" },
  ];

  return (
    <DashboardLayout title="Transport" menuItems={menuItems}>
      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Bus No" value="UP15-2034" color="text-blue-600" />
        <MetricCard title="ETA" value="8 mins" color="text-green-600" />
        <MetricCard title="Route" value="R-12" color="text-purple-600" />
        <MetricCard title="Status" value="On Route" color="text-orange-600" />
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Live Tracking</h2>
        <div className="space-y-3">
          <div className="bg-slate-50 p-4 rounded-xl">Current Stop: Sector 4</div>
          <div className="bg-slate-50 p-4 rounded-xl">Pickup Time: 7:45 AM</div>
          <div className="bg-slate-50 p-4 rounded-xl">Drop Time: 2:30 PM</div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ParentTransport;