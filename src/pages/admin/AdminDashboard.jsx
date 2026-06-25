import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import Toast from "../../components/common/Toast";
import { schoolStats, studentsList } from "../../data/admin";
import { FaHome } from "react-icons/fa";

function AdminDashboard() {
  const [students, setStudents] = useState(studentsList);
  const [toast, setToast] = useState("");

  const menuItems = [
    { label: "Dashboard", path: "/admin" },
    { label: "Students", path: "/admin/students" },
    { label: "Staff", path: "/admin/staff" },
    { label: "Fees", path: "/admin/fees" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Notices", path: "/admin/notices" },
  ];

  const addStudent = () => {
    const newStudent = {
      id: `ST${1000 + students.length + 1}`,
      name: `Student ${students.length + 1}`,
      class: "10-A",
    };

    setStudents([...students, newStudent]);
    setToast("Student Added Successfully!");
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaHome className="text-blue-500 text-4xl" />
          <span>Admin Dashboard</span>
        </div>
      }
      menuItems={menuItems}
    >      <Toast message={toast} />

      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Total Students" value={schoolStats.students} color="text-blue-600" />
        <MetricCard title="Teachers" value={schoolStats.teachers} color="text-green-600" />
        <MetricCard title="Revenue" value={schoolStats.revenue} color="text-purple-600" />
        <MetricCard title="Graduating Batch" value="76" color="text-orange-600" />      </div>

      <div className="card">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Student Management</h2>

          <button
            onClick={addStudent}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            Add Student
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-3">ID</th>
              <th>Name</th>
              <th>Class</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b">
                <td className="py-3">{student.id}</td>
                <td>{student.name}</td>
                <td>{student.class}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;