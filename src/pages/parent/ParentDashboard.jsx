import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import Toast from "../../components/common/Toast";
import { feeData, paymentHistory } from "../../data/fees";

function ParentDashboard() {
  const [toast, setToast] = useState("");
  const [payments, setPayments] = useState(paymentHistory);
  const menuItems = [
    { label: "Dashboard", path: "/parent" },
    { label: "Fees", path: "/parent/fees" },
    { label: "Progress", path: "/parent/progress" },
    { label: "Transport", path: "/parent/transport" },
    { label: "Events", path: "/parent/events" },
    { label: "Notices", path: "/parent/notices" },
  ];


  const handlePayFee = () => {
    const updated = payments.map((item) =>
      item.status === "Pending"
        ? { ...item, status: "Paid" }
        : item
    );

    setPayments(updated);
    setToast("Payment Successful!");

    setTimeout(() => setToast(""), 2500);
  };

  return (
    <DashboardLayout title="Parent Portal" menuItems={menuItems}>
      <Toast message={toast} />

      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Attendance" value="94%" color="text-green-600" />
        <MetricCard title="Pending Fees" value="₹12,500" color="text-red-600" />
        <MetricCard title="Paid Fees" value="₹48,000" color="text-blue-600" />
        <MetricCard title="Bus Status" value="On Route" color="text-purple-600" />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 card">
          <h2 className="text-xl font-bold mb-4">Payment History</h2>

          <table className="w-full">
            <thead>
              <tr className="text-left border-b">
                <th className="py-3">Month</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="py-3">{item.month}</td>
                  <td>₹{item.amount}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            onClick={handlePayFee}
            className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-xl"
          >
            Pay Pending Fees
          </button>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Bus Tracking</h2>

          <div className="space-y-4">
            <div className="bg-slate-50 p-3 rounded-xl">
              Bus No: UP15-2034
            </div>

            <div className="bg-slate-50 p-3 rounded-xl">
              Current Stop: Sector 4
            </div>

            <div className="bg-slate-50 p-3 rounded-xl">
              ETA: 8 mins
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ParentDashboard;