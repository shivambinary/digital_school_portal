import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import StudentAttendanceChart from "../../components/charts/StudentAttendanceChart";
import { FaCalendarCheck } from "react-icons/fa";


function StudentAttendance() {
  const menuItems = [
    { label: "Dashboard", path: "/student" },
    { label: "Attendance", path: "/student/attendance" },
    { label: "Timetable", path: "/student/timetable" },
    { label: "Assignments", path: "/student/assignments" },
    { label: "Grades", path: "/student/grades" },
    { label: "Library", path: "/student/library" },
    { label: "Notices", path: "/student/notices" },
  ]

  const monthlyLogs = [
    { month: "Jan", attendance: "92%" },
    { month: "Feb", attendance: "94%" },
    { month: "Mar", attendance: "96%" },
    { month: "Apr", attendance: "93%" },
  ];

  return (
    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaCalendarCheck className="text-blue-500 text-2xl" />
          <span>Attendance</span>
        </div>
      }
      menuItems={menuItems}
    >      {/* Row 1 */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Attendance Rate" value="94%" color="text-green-600" />
        <MetricCard title="Present Days" value="112" color="text-blue-600" />
        <MetricCard title="Absent Days" value="6" color="text-red-600" />
        <MetricCard title="Late Entries" value="3" color="text-orange-600" />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <StudentAttendanceChart />
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Attendance Insights</h2>

          <div className="space-y-4">
            <div className="bg-green-50 p-4 rounded-xl">
              Best Month: March (96%)
            </div>

            <div className="bg-blue-50 p-4 rounded-xl">
              Weekly Average: 95%
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl">
              Attendance Goal: 97%
            </div>
          </div>
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 card">
          <h2 className="text-xl font-bold mb-4">Monthly Attendance Log</h2>

          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="py-3">Month</th>
                <th>Attendance</th>
              </tr>
            </thead>

            <tbody>
              {monthlyLogs.map((log, index) => (
                <tr key={index} className="border-b">
                  <td className="py-3">{log.month}</td>
                  <td>{log.attendance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>

          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl">
              Present on Monday
            </div>

            <div className="bg-slate-50 p-3 rounded-xl">
              Late entry on Wednesday
            </div>

            <div className="bg-slate-50 p-3 rounded-xl">
              Perfect attendance streak: 12 days
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default StudentAttendance;