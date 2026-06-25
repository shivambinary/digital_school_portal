import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import AssignmentTable from "../../components/tables/AssignmentTable";
import { assignments } from "../../data/students";
import { FaBook } from "react-icons/fa";

function StudentAssignments() {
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
          <FaBook className="text-blue-500 text-2xl" />
          <span>Assignments</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Total Assignments" value="18" color="text-blue-600" />
        <MetricCard title="Pending" value="3" color="text-red-600" />
        <MetricCard title="Submitted" value="15" color="text-green-600" />
        <MetricCard title="Completion" value="83%" color="text-purple-600" />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <AssignmentTable assignments={assignments} onAssignmentClick={() => { }} />
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Assignment Insights</h2>
          <div className="space-y-3">
            <div className="bg-red-50 p-4 rounded-xl">3 assignments due this week</div>
            <div className="bg-green-50 p-4 rounded-xl">Best subject: English</div>
            <div className="bg-blue-50 p-4 rounded-xl">Submission rate: 83%</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default StudentAssignments;