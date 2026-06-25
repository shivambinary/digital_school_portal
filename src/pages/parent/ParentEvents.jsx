import DashboardLayout from "../../layouts/DashboardLayout";
import MetricCard from "../../components/cards/MetricCard";

function ParentEvents() {
  const menuItems = [
    { label: "Dashboard", path: "/parent" },
    { label: "Fees", path: "/parent/fees" },
    { label: "Progress", path: "/parent/progress" },
    { label: "Transport", path: "/parent/transport" },
    { label: "Events", path: "/parent/events" },
    { label: "Notices", path: "/parent/notices" },
  ];

  const events = [
    {
      name: "Parent Teacher Meeting",
      date: "30 June",
      time: "10:00 AM",
      venue: "School Auditorium",
    },
    {
      name: "Science Exhibition",
      date: "5 July",
      time: "11:00 AM",
      venue: "Main Hall",
    },
    {
      name: "Annual Sports Day",
      date: "15 July",
      time: "9:00 AM",
      venue: "School Ground",
    },
  ];

  return (
    <DashboardLayout title="Events" menuItems={menuItems}>
      <div className="grid grid-cols-4 gap-5 mb-6">
        <MetricCard title="Upcoming Events" value="3" color="text-blue-600" />
        <MetricCard title="This Month" value="2" color="text-green-600" />
        <MetricCard title="Holidays" value="4" color="text-purple-600" />
        <MetricCard title="Meetings" value="1" color="text-orange-600" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 card">
          <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>

          <div className="space-y-4">
            {events.map((event, index) => (
              <div key={index} className="bg-slate-50 p-5 rounded-xl">
                <h3 className="font-bold text-lg">{event.name}</h3>
                <p className="text-slate-600 mt-2">Date: {event.date}</p>
                <p className="text-slate-600">Time: {event.time}</p>
                <p className="text-slate-600">Venue: {event.venue}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Calendar Highlights</h2>

          <div className="space-y-3">
            <div className="bg-blue-50 p-3 rounded-xl">
              PTM on 30 June
            </div>

            <div className="bg-green-50 p-3 rounded-xl">
              Summer break starts 20 July
            </div>

            <div className="bg-yellow-50 p-3 rounded-xl">
              Mid-term exams in August
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ParentEvents;