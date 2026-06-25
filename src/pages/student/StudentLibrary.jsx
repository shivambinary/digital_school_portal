import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import { FaBookOpen } from "react-icons/fa";

function StudentLibrary() {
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
          <FaBookOpen className="text-blue-500 text-2xl" />
          <span>Library</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Issued Books" value="2" color="text-blue-600" />
        <MetricCard title="Returned" value="12" color="text-green-600" />
        <MetricCard title="Fine Due" value="₹0" color="text-red-600" />
        <MetricCard title="Recommended" value="5" color="text-purple-600" />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 card">
          <h2 className="text-xl font-bold mb-4">Issued Books</h2>

          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="py-3">Book</th>
                <th>Issued</th>
                <th>Due</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3">Physics Fundamentals</td>
                <td>10 Jun</td>
                <td>25 Jun</td>
              </tr>
              <tr>
                <td className="py-3">Advanced Mathematics</td>
                <td>12 Jun</td>
                <td>30 Jun</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Due Tracker</h2>
          <div className="space-y-3">
            <div className="bg-yellow-50 p-3 rounded-xl">
              Physics due in 5 days
            </div>
            <div className="bg-green-50 p-3 rounded-xl">
              No overdue books
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Reading History</h2>
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl">Chemistry Basics</div>
            <div className="bg-slate-50 p-3 rounded-xl">English Literature</div>
            <div className="bg-slate-50 p-3 rounded-xl">Biology Essentials</div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recommended Books</h2>
          <div className="space-y-3">
            <div className="bg-blue-50 p-3 rounded-xl">Modern Physics</div>
            <div className="bg-blue-50 p-3 rounded-xl">Data Structures</div>
            <div className="bg-blue-50 p-3 rounded-xl">Calculus Basics</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default StudentLibrary;