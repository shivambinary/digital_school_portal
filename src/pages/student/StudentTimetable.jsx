import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";
import { FaClock } from "react-icons/fa";

function StudentTimetable() {
    const menuItems = [
        { label: "Dashboard", path: "/student" },
        { label: "Attendance", path: "/student/attendance" },
        { label: "Timetable", path: "/student/timetable" },
        { label: "Assignments", path: "/student/assignments" },
        { label: "Grades", path: "/student/grades" },
        { label: "Library", path: "/student/library" },
        { label: "Notices", path: "/student/notices" },
    ]

    const timetable = [
        { time: "8:00 - 9:00", subject: "Mathematics", teacher: "Mrs. Verma", room: "A-12" },
        { time: "9:00 - 10:00", subject: "Science", teacher: "Mr. Sharma", room: "B-08" },
        { time: "10:15 - 11:15", subject: "English", teacher: "Ms. Singh", room: "C-03" },
        { time: "11:15 - 12:15", subject: "Computer", teacher: "Mr. Raj", room: "Lab-2" },
        { time: "1:00 - 2:00", subject: "Physics", teacher: "Mr. Khan", room: "Lab-1" },
    ];

    return (
        <DashboardLayout
            title={
                <div className="flex items-center gap-3">
                    <FaClock className="text-blue-500 text-2xl" />
                    <span>Timetable</span>
                </div>
            }
            menuItems={menuItems}
        >      <div className="grid grid-cols-4 gap-5 mb-6">
                <MetricCard title="Classes Today" value="5" color="text-blue-600" />
                <MetricCard title="Current Class" value="Math" color="text-green-600" />
                <MetricCard title="Next Class" value="Science" color="text-purple-600" />
                <MetricCard title="Free Periods" value="1" color="text-orange-600" />
            </div>

            <div className="card">
                <h2 className="text-xl font-bold mb-4">Today's Schedule</h2>

                <table className="w-full">
                    <thead>
                        <tr className="border-b text-left">
                            <th className="py-3">Time</th>
                            <th>Subject</th>
                            <th>Teacher</th>
                            <th>Room</th>
                        </tr>
                    </thead>

                    <tbody>
                        {timetable.map((item, index) => (
                            <tr key={index} className="border-b">
                                <td className="py-4">{item.time}</td>
                                <td>{item.subject}</td>
                                <td>{item.teacher}</td>
                                <td>{item.room}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}

export default StudentTimetable;