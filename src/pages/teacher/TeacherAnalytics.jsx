import DashboardLayout from "../../layouts/DashboardLayout";

function TeacherAnalytics() {
  const menuItems = [
    { label: "Dashboard", path: "/teacher" },
    { label: "Attendance", path: "/teacher/attendance" },
    { label: "Timetable", path: "/teacher/timetable" },
    { label: "Assignments", path: "/teacher/assignments" },
    { label: "Gradebook", path: "/teacher/gradebook" },
    { label: "Analytics", path: "/teacher/analytics" },
  ]

  return (
    <DashboardLayout title="Analytics" menuItems={menuItems}>
      <div className="grid grid-cols-3 gap-5">
        <div className="card">
          <h2 className="text-lg font-bold">Class Average</h2>
          <p className="text-4xl mt-4 text-blue-600">82%</p>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold">Top Score</h2>
          <p className="text-4xl mt-4 text-green-600">97%</p>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold">Attendance</h2>
          <p className="text-4xl mt-4 text-purple-600">94%</p>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default TeacherAnalytics;