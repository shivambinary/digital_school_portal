import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Toast from "../../components/common/Toast";

function TeacherGradebook() {
  const [toast, setToast] = useState("");

  const menuItems = [
    { label: "Dashboard", path: "/teacher" },
    { label: "Attendance", path: "/teacher/attendance" },
    { label: "Timetable", path: "/teacher/timetable" },
    { label: "Assignments", path: "/teacher/assignments" },
    { label: "Gradebook", path: "/teacher/gradebook" },
    { label: "Analytics", path: "/teacher/analytics" },
  ]

  const saveGrades = () => {
    setToast("Grades Saved Successfully!");
    setTimeout(() => setToast(""), 2000);
  };

  return (
    <DashboardLayout title="Gradebook" menuItems={menuItems}>
      <Toast message={toast} />

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Gradebook</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Student</th>
              <th>Marks</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="py-3">Rahul</td>
              <td><input className="border p-2 rounded" defaultValue="85" /></td>
            </tr>
            <tr>
              <td className="py-3">Sneha</td>
              <td><input className="border p-2 rounded" defaultValue="91" /></td>
            </tr>
          </tbody>
        </table>

        <button
          onClick={saveGrades}
          className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-xl"
        >
          Save Grades
        </button>
      </div>
    </DashboardLayout>
  );
}

export default TeacherGradebook;