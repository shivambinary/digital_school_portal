import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import StudentDashboard from "./pages/student/StudentDashboard";
import ParentDashboard from "./pages/parent/ParentDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import TeacherAttendance from "./pages/teacher/TeacherAttendance";
import TeacherAssignments from "./pages/teacher/TeacherAssignments";
import TeacherGradebook from "./pages/teacher/TeacherGradebook";
import TeacherAnalytics from "./pages/teacher/TeacherAnalytics";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentAssignments from "./pages/student/StudentAssignments";
import StudentGrades from "./pages/student/StudentGrades";
import StudentLibrary from "./pages/student/StudentLibrary";
import StudentNotices from "./pages/student/StudentNotices";
import ParentFees from "./pages/parent/ParentFees";
import ParentProgress from "./pages/parent/ParentProgress";
import ParentTransport from "./pages/parent/ParentTransport";
import ParentEvents from "./pages/parent/ParentEvents";
import ParentNotices from "./pages/parent/ParentNotices";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminStaff from "./pages/admin/AdminStaff";
import AdminFees from "./pages/admin/AdminFees";
import AdminReports from "./pages/admin/AdminReports";
import AdminNotices from "./pages/admin/AdminNotices";
import StudentTimetable from "./pages/student/StudentTimetable";
import TeacherTimetable from "./pages/teacher/TeacherTimetable";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/parent" element={<ParentDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/teacher/attendance" element={<TeacherAttendance />} />
        <Route path="/teacher/assignments" element={<TeacherAssignments />} />
        <Route path="/teacher/gradebook" element={<TeacherGradebook />} />
        <Route path="/teacher/analytics" element={<TeacherAnalytics />} />
        <Route path="/student/attendance" element={<StudentAttendance />} />
        <Route path="/student/assignments" element={<StudentAssignments />} />
        <Route path="/student/grades" element={<StudentGrades />} />
        <Route path="/student/library" element={<StudentLibrary />} />
        <Route path="/student/notices" element={<StudentNotices />} />
        <Route path="/parent/fees" element={<ParentFees />} />
        <Route path="/parent/progress" element={<ParentProgress />} />
        <Route path="/parent/transport" element={<ParentTransport />} />
        <Route path="/parent/events" element={<ParentEvents />} />
        <Route path="/parent/notices" element={<ParentNotices />} />
        <Route path="/admin/students" element={<AdminStudents />} />
        <Route path="/admin/staff" element={<AdminStaff />} />
        <Route path="/admin/fees" element={<AdminFees />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/notices" element={<AdminNotices />} />
        <Route path="/student/timetable" element={<StudentTimetable />} />
        <Route path="/teacher/timetable" element={<TeacherTimetable />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;