import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";

function TeacherTimetable() {
    const menuItems = [
        { label: "Dashboard", path: "/teacher" },
        { label: "Attendance", path: "/teacher/attendance" },
        { label: "Timetable", path: "/teacher/timetable" },
        { label: "Assignments", path: "/teacher/assignments" },
        { label: "Gradebook", path: "/teacher/gradebook" },
        { label: "Analytics", path: "/teacher/analytics" },
    ]

    const classes = [
        { time: "8:00 - 9:00", class: "10-A", subject: "Math", room: "A-12" },
        { time: "9:00 - 10:00", class: "10-B", subject: "Math", room: "A-13" },
        { time: "10:15 - 11:15", class: "9-A", subject: "Math", room: "B-02" },
        { time: "12:15 - 1:15", class: "11-A", subject: "Math", room: "C-05" },
    ];

    return (
        <DashboardLayout title="Timetable" menuItems={menuItems}>
            <div className="grid grid-cols-4 gap-5 mb-6">
                <MetricCard title="Classes Today" value="4" color="text-blue-600" />
                <MetricCard title="Free Periods" value="2" color="text-green-600" />
                <MetricCard title="Subject" value="Math" color="text-purple-600" />
                <MetricCard title="Rooms" value="4" color="text-orange-600" />
            </div>

            <div className="card">
                <h2 className="text-xl font-bold mb-4">Teaching Schedule</h2>

                <table className="w-full">
                    <thead>
                        <tr className="border-b text-left">
                            <th className="py-3">Time</th>
                            <th>Class</th>
                            <th>Subject</th>
                            <th>Room</th>
                        </tr>
                    </thead>

                    <tbody>
                        {classes.map((item, index) => (
                            <tr key={index} className="border-b">
                                <td className="py-4">{item.time}</td>
                                <td>{item.class}</td>
                                <td>{item.subject}</td>
                                <td>{item.room}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}

export default TeacherTimetable;