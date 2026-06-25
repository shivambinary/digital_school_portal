import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import { FaChartBar } from "react-icons/fa";

function StudentGrades() {
  const menuItems = [
    { label: "Dashboard", path: "/student" },
    { label: "Attendance", path: "/student/attendance" },
    { label: "Timetable", path: "/student/timetable" },
    { label: "Assignments", path: "/student/assignments" },
    { label: "Grades", path: "/student/grades" },
    { label: "Library", path: "/student/library" },
    { label: "Notices", path: "/student/notices" },
  ]

  const grades = [
    { subject: "Math", marks: 91 },
    { subject: "Science", marks: 88 },
    { subject: "English", marks: 95 },
    { subject: "Computer", marks: 97 },
  ];

  return (
    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaChartBar className="text-blue-500 text-2xl" />
          <span>Grades</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Overall Score" value="92%" color="text-blue-600" />
        <MetricCard title="Rank" value="5" color="text-green-600" />
        <MetricCard title="Best Subject" value="CS" color="text-purple-600" />
        <MetricCard title="GPA" value="8.7" color="text-orange-600" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 grid grid-cols-2 gap-5">
          {grades.map((grade, index) => (
            <div key={index} className="card">
              <h3 className="font-bold">{grade.subject}</h3>
              <p className="text-4xl mt-4 text-green-600">{grade.marks}%</p>
            </div>
          ))}
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Performance Insights</h2>
          <div className="space-y-3">
            <div className="bg-green-50 p-3 rounded-xl">Excellent performance in Computer Science</div>
            <div className="bg-yellow-50 p-3 rounded-xl">Science needs improvement</div>
            <div className="bg-blue-50 p-3 rounded-xl">Class rank improved by 2</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default StudentGrades;