import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import RevenueChart from "../../components/charts/RevenueChart";
import ExportButton from "../../components/common/ExportButton";
import { FaFileAlt } from "react-icons/fa";

function AdminReports() {
  const menuItems = [
    { label: "Dashboard", path: "/admin" },
    { label: "Students", path: "/admin/students" },
    { label: "Staff", path: "/admin/staff" },
    { label: "Fees", path: "/admin/fees" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Notices", path: "/admin/notices" },
  ];

  return (
    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaFileAlt className="text-blue-500 text-2xl" />
          <span>Reports</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Generated" value="86" color="text-blue-600" />
        <MetricCard title="Attendance Reports" value="22" color="text-green-600" />
        <MetricCard title="Fee Reports" value="19" color="text-purple-600" />
        <MetricCard title="Academic Reports" value="45" color="text-orange-600" />
      </div>

      <div className="card">
        <div className="space-y-3">
          <div className="bg-slate-50 p-4 rounded-xl">Monthly Attendance Report</div>
          <div className="bg-slate-50 p-4 rounded-xl">Revenue Collection Report</div>
          <div className="bg-slate-50 p-4 rounded-xl">Academic Performance Report</div>
        </div>
      </div>

      <div className="mb-6">
        <RevenueChart />
      </div>

      <div className="mb-6">
        <ExportButton label="Download Reports" />
      </div>
    </DashboardLayout>

  );
}

export default AdminReports;