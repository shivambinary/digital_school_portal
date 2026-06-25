import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import StudentModal from "../../components/modals/StudentModal";
import { useState } from "react";
import { studentsList } from "../../data/admin";
import { FaUserGraduate } from "react-icons/fa";

function AdminStudents() {
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const menuItems = [
    { label: "Dashboard", path: "/admin" },
    { label: "Students", path: "/admin/students" },
    { label: "Staff", path: "/admin/staff" },
    { label: "Fees", path: "/admin/fees" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Notices", path: "/admin/notices" },
  ];

  const filteredStudents = studentsList.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout
      title={
        <div className="flex items-center gap-3">
          <FaUserGraduate className="text-blue-500 text-2xl" />
          <span>Student Management</span>
        </div>
      }
      menuItems={menuItems}
    >      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Students" value="524" color="text-blue-600" />
        <MetricCard title="Classes" value="18" color="text-green-600" />
        <MetricCard title="New Admissions" value="24" color="text-purple-600" />
        <MetricCard title="Graduating Batch" value="76" color="text-orange-600" />      </div>

      <div className="card p-5">
        <h2 className="text-xl font-bold mb-4">Student Records</h2>

        <input
          type="text"
          placeholder="Search student..."
          className="border px-4 py-2 rounded-xl mb-4 w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="space-y-3">
          {filteredStudents.slice(0, 15).map((student) => (
            <div
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              className="bg-slate-50 p-4 rounded-xl cursor-pointer hover:bg-blue-50"
            >
              {student.id} - {student.name} - {student.class}
            </div>
          ))}
        </div>
      </div>

      <StudentModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </DashboardLayout>
  );
}

export default AdminStudents;