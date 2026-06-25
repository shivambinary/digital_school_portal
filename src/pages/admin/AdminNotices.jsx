import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import { FaBell } from "react-icons/fa";

function AdminNotices() {
  const menuItems = [
    { label: "Dashboard", path: "/admin" },
    { label: "Students", path: "/admin/students" },
    { label: "Staff", path: "/admin/staff" },
    { label: "Fees", path: "/admin/fees" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Notices", path: "/admin/notices" },
  ];

  const [noticeText, setNoticeText] = useState("");
  const [notices, setNotices] = useState([
    "PTM scheduled for 30 June",
    "Annual Sports Day preparations",
    "Exam schedule published",
  ]);

  const publishNotice = () => {
    if (!noticeText.trim()) return;

    setNotices([noticeText, ...notices]);
    setNoticeText("");
  };

  return (
    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaBell className="text-blue-500 text-2xl" />
          <span>School Notices</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Active Notices" value={notices.length} color="text-blue-600" />
        <MetricCard title="Urgent" value="3" color="text-red-600" />
        <MetricCard title="Events" value="5" color="text-purple-600" />
        <MetricCard title="Circulars" value="4" color="text-orange-600" />
      </div>

      <div className="card mb-6">
        <h2 className="text-xl font-bold mb-4">Publish New Notice</h2>

        <div className="flex gap-4">
          <input
            value={noticeText}
            onChange={(e) => setNoticeText(e.target.value)}
            placeholder="Write notice..."
            className="flex-1 border rounded-xl px-4 py-3"
          />

          <button
            onClick={publishNotice}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Publish
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {notices.map((notice, index) => (
          <div key={index} className="card">
            {notice}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default AdminNotices;