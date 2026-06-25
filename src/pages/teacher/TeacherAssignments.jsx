import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Toast from "../../components/common/Toast";

function TeacherAssignments() {
  const [toast, setToast] = useState("");
  const [assignments, setAssignments] = useState([
    { title: "Algebra Worksheet", class: "10-A" },
    { title: "Trigonometry Quiz", class: "10-B" },
  ]);

  const menuItems = [
    { label: "Dashboard", path: "/teacher" },
    { label: "Attendance", path: "/teacher/attendance" },
    { label: "Timetable", path: "/teacher/timetable" },
    { label: "Assignments", path: "/teacher/assignments" },
    { label: "Gradebook", path: "/teacher/gradebook" },
    { label: "Analytics", path: "/teacher/analytics" },
  ]

  const publishAssignment = () => {
    setAssignments([
      ...assignments,
      {
        title: `New Assignment ${assignments.length + 1}`,
        class: "10-A",
      },
    ]);

    setToast("Assignment Published!");
    setTimeout(() => setToast(""), 2000);
  };

  return (
    <DashboardLayout title="Assignments" menuItems={menuItems}>
      <Toast message={toast} />

      <div className="card">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Assignments</h2>

          <button
            onClick={publishAssignment}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            Publish Assignment
          </button>
        </div>

        {assignments.map((assignment, index) => (
          <div key={index} className="bg-slate-50 p-4 rounded-xl mb-3">
            <p className="font-bold">{assignment.title}</p>
            <p>{assignment.class}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default TeacherAssignments;