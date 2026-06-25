import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import Toast from "../../components/common/Toast";
import { students } from "../../data/teachers";

function TeacherDashboard() {
  const [toast, setToast] = useState("");
  const [attendanceData, setAttendanceData] = useState(students);
  const menuItems = [
    { label: "Dashboard", path: "/teacher" },
    { label: "Attendance", path: "/teacher/attendance" },
    { label: "Timetable", path: "/teacher/timetable" },
    { label: "Assignments", path: "/teacher/assignments" },
    { label: "Gradebook", path: "/teacher/gradebook" },
    { label: "Analytics", path: "/teacher/analytics" },
  ]
  const markAttendance = (roll, status) => {
    const updated = attendanceData.map((student) =>
      student.roll === roll ? { ...student, attendance: status } : student
    );

    setAttendanceData(updated);
  };

  const saveAttendance = () => {
    setToast("Attendance Saved Successfully!");
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <DashboardLayout title="Teacher Dashboard" menuItems={menuItems}>
      <Toast message={toast} />

      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Classes Today" value="5" color="text-blue-600" />
        <MetricCard title="Pending Evaluations" value="28" color="text-red-600" />
        <MetricCard title="Assignments Published" value="16" color="text-green-600" />
        <MetricCard title="Leave Requests" value="3" color="text-purple-600" />
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Mark Attendance</h2>

        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-3">Roll</th>
              <th>Name</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {attendanceData.map((student) => (
              <tr key={student.roll} className="border-b">
                <td className="py-3">{student.roll}</td>
                <td>{student.name}</td>
                <td>{student.attendance}</td>
                <td className="flex gap-2 py-3">
                  <button
                    onClick={() => markAttendance(student.roll, "Present")}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Present
                  </button>

                  <button
                    onClick={() => markAttendance(student.roll, "Absent")}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={saveAttendance}
          className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-xl"
        >
          Save Attendance
        </button>
      </div>
    </DashboardLayout>
  );
}

export default TeacherDashboard;