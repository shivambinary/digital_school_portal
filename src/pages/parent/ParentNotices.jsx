import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";

function ParentNotices() {
  const menuItems = [
    { label: "Dashboard", path: "/parent" },
    { label: "Fees", path: "/parent/fees" },
    { label: "Progress", path: "/parent/progress" },
    { label: "Transport", path: "/parent/transport" },
    { label: "Events", path: "/parent/events" },
    { label: "Notices", path: "/parent/notices" },
  ];

  return (
    <DashboardLayout title="Notices" menuItems={menuItems}>
      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="New Notices" value="4" color="text-blue-600" />
        <MetricCard title="Urgent" value="1" color="text-red-600" />
        <MetricCard title="Circulars" value="2" color="text-purple-600" />
        <MetricCard title="Events" value="3" color="text-green-600" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 card">
          <h2 className="text-xl font-bold mb-4">Important Notices</h2>

          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-xl">Fee reminder for April dues</div>
            <div className="bg-blue-50 p-4 rounded-xl">PTM scheduled on 30 June</div>
            <div className="bg-yellow-50 p-4 rounded-xl">School timing updated</div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Announcements</h2>

          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl">Holiday notice</div>
            <div className="bg-slate-50 p-3 rounded-xl">Exam schedule</div>
            <div className="bg-slate-50 p-3 rounded-xl">Bus route update</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ParentNotices;