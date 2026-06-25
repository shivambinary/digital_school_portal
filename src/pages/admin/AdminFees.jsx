import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import RevenueChart from "../../components/charts/RevenueChart";
import { FaMoneyBill } from "react-icons/fa";
function AdminFees() {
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
          <FaMoneyBill className="text-blue-500 text-2xl" />
          <span>Fees</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Collected" value="₹12.8L" color="text-green-600" />
        <MetricCard title="Pending" value="₹2.1L" color="text-red-600" />
        <MetricCard title="Paid" value="482" color="text-blue-600" />
        <MetricCard title="Pending Accounts" value="42" color="text-orange-600" />
      </div>

      <div className="card">
        <div className="space-y-3">
          <div className="bg-green-50 p-4 rounded-xl">Class 10A — 98% Paid</div>
          <div className="bg-yellow-50 p-4 rounded-xl">Class 9B — 87% Paid</div>
          <div className="bg-red-50 p-4 rounded-xl">Class 8C — 74% Paid</div>

        </div>
      </div>
      <div className="mb-6">
        <RevenueChart />
      </div>
    </DashboardLayout>
  );
}

export default AdminFees;