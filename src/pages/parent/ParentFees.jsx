import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";

function ParentFees() {
  const menuItems = [
    { label: "Dashboard", path: "/parent" },
    { label: "Fees", path: "/parent/fees" },
    { label: "Progress", path: "/parent/progress" },
    { label: "Transport", path: "/parent/transport" },
    { label: "Events", path: "/parent/events" },
    { label: "Notices", path: "/parent/notices" },
  ];

  return (
    <DashboardLayout title="Fees" menuItems={menuItems}>
      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Total Fees" value="₹60,500" color="text-blue-600" />
        <MetricCard title="Paid" value="₹48,000" color="text-green-600" />
        <MetricCard title="Pending" value="₹12,500" color="text-red-600" />
        <MetricCard title="Receipts" value="4" color="text-purple-600" />
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Payment History</h2>
        <div className="space-y-3">
          <div className="bg-slate-50 p-4 rounded-xl">Jan - ₹12,000 Paid</div>
          <div className="bg-slate-50 p-4 rounded-xl">Feb - ₹12,000 Paid</div>
          <div className="bg-red-50 p-4 rounded-xl">Apr - ₹12,500 Pending</div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ParentFees;