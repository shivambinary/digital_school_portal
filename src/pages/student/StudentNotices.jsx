import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import { FaBell } from "react-icons/fa";

function StudentNotices() {
  const menuItems = [
    { label: "Dashboard", path: "/student" },
    { label: "Attendance", path: "/student/attendance" },
    { label: "Timetable", path: "/student/timetable" },
    { label: "Assignments", path: "/student/assignments" },
    { label: "Grades", path: "/student/grades" },
    { label: "Library", path: "/student/library" },
    { label: "Notices", path: "/student/notices" },
  ]

  return (
    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaBell className="text-blue-500 text-2xl" />
          <span>Notices</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="New Notices" value="4" color="text-red-600" />
        <MetricCard title="Events" value="3" color="text-blue-600" />
        <MetricCard title="Circulars" value="2" color="text-purple-600" />
        <MetricCard title="Urgent" value="1" color="text-orange-600" />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 card">
          <h2 className="text-xl font-bold mb-4">Important Notices</h2>
          <div className="space-y-3">
            <div className="bg-red-50 p-4 rounded-xl">PTM on 30 June</div>
            <div className="bg-blue-50 p-4 rounded-xl">Science Exhibition next week</div>
            <div className="bg-yellow-50 p-4 rounded-xl">Sports Day Registration Open</div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>
          <div className="space-y-3">
            <div className="bg-green-50 p-3 rounded-xl">PTM Meeting</div>
            <div className="bg-blue-50 p-3 rounded-xl">Science Exhibition</div>
            <div className="bg-orange-50 p-3 rounded-xl">Sports Day</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Circulars</h2>
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl">Holiday schedule updated</div>
            <div className="bg-slate-50 p-3 rounded-xl">Exam dates released</div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Announcements Feed</h2>
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl">New library books available</div>
            <div className="bg-slate-50 p-3 rounded-xl">Math workshop registration started</div>
            <div className="bg-slate-50 p-3 rounded-xl">Class photos uploaded</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default StudentNotices;