import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import { FaUsers } from "react-icons/fa";

function AdminStaff() {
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
          <FaUsers className="text-blue-500 text-3xl" />
          <span>Staff Management</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Teachers" value="42" color="text-blue-600" />
        <MetricCard title="Admin Staff" value="18" color="text-green-600" />
        <MetricCard title="Departments" value="7" color="text-purple-600" />
        <MetricCard title="Present" value="96%" color="text-orange-600" />
      </div>

      <div className="card">
        <div className="space-y-3">
          <div className="bg-slate-50 p-4 rounded-xl">Priya Verma — Mathematics</div>
          <div className="bg-slate-50 p-4 rounded-xl">Ankit Sharma — Physics</div>
          <div className="bg-slate-50 p-4 rounded-xl">Neha Singh — Chemistry</div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminStaff;