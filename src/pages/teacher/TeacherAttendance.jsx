import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Toast from "../../components/common/Toast";
import { students } from "../../data/teachers";

function TeacherAttendance() {
  const [attendanceData, setAttendanceData] = useState(students);
  const [toast, setToast] = useState("");
  const menuItems = [
    { label: "Dashboard", path: "/teacher" },
    { label: "Attendance", path: "/teacher/attendance" },
    { label: "Timetable", path: "/teacher/timetable" },
    { label: "Assignments", path: "/teacher/assignments" },
    { label: "Gradebook", path: "/teacher/gradebook" },
    { label: "Analytics", path: "/teacher/analytics" },
  ]

  const markAttendance = (roll, status) => {
    setAttendanceData(
      attendanceData.map((student) =>
        student.roll === roll
          ? { ...student, attendance: status }
          : student
      )
    );
  };

  const saveAttendance = () => {
    setToast("Attendance Saved Successfully!");
    setTimeout(() => setToast(""), 2000);
  };

  return (
    <DashboardLayout title="Attendance" menuItems={menuItems}>
      <Toast message={toast} />

      <div className="card">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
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
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Present
                  </button>
                  <button
                    onClick={() => markAttendance(student.roll, "Absent")}
                    className="bg-red-500 text-white px-3 py-1 rounded"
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

export default TeacherAttendance;