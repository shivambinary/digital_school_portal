import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import AttendanceChart from "../../components/charts/AttendanceChart";
import AssignmentTable from "../../components/tables/AssignmentTable";
import AssignmentModal from "../../components/modals/AssignmentModal";
import Toast from "../../components/common/Toast";
import { notices, assignments as initialAssignments } from "../../data/students";
import { FaUserGraduate } from "react-icons/fa";


function StudentDashboard() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [toast, setToast] = useState("");

  const menuItems = [
    { label: "Dashboard", path: "/student" },
    { label: "Attendance", path: "/student/attendance" },
    { label: "Timetable", path: "/student/timetable" },
    { label: "Assignments", path: "/student/assignments" },
    { label: "Grades", path: "/student/grades" },
    { label: "Library", path: "/student/library" },
    { label: "Notices", path: "/student/notices" },
  ]

  const handleSubmitHomework = () => {
    const updated = assignments.map((item) =>
      item.title === selectedAssignment.title
        ? { ...item, status: "Submitted" }
        : item
    );

    setAssignments(updated);
    setSelectedAssignment(null);
    setToast("Homework Submitted Successfully!");

    setTimeout(() => setToast(""), 2500);
  };

  return (

    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaUserGraduate className="text-blue-500 text-2xl" />
          <span>Student Dashboard</span>
        </div>
      }
      menuItems={menuItems}
    >


      <Toast message={toast} />

      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Attendance" value="94%" color="text-green-600" />
        <MetricCard title="GPA" value="8.7" color="text-blue-600" />
        <MetricCard title="Assignments" value="3 Pending" color="text-red-600" />
        <MetricCard title="Library Books" value="2 Issued" color="text-purple-600" />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <AttendanceChart />
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Notices</h2>

          <div className="space-y-3">
            {notices.map((notice, index) => (
              <div key={index} className="bg-slate-50 p-3 rounded-xl">
                {notice}
              </div>
            ))}
          </div>
        </div>
      </div>

      <AssignmentTable
        assignments={assignments}
        onAssignmentClick={setSelectedAssignment}
      />

      <AssignmentModal
        assignment={selectedAssignment}
        onClose={() => setSelectedAssignment(null)}
        onSubmit={handleSubmitHomework}
      />
    </DashboardLayout>
  );
}

export default StudentDashboard;