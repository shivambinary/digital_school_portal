import { useState } from "react";

function Navbar({ title }) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="bg-white/90 backdrop-blur-md shadow-md px-6 py-5 rounded-2xl border border-slate-100 flex justify-between items-center relative">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">{title}</h1>
        <p className="text-sm text-slate-500 mt-1">
          Welcome back to your dashboard
        </p>
      </div>

      <div className="flex gap-4 items-center">
        <input
          type="text"
          placeholder="Search..."
          className="border rounded-xl px-4 py-2 w-64"
        />

        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="bg-slate-100 px-4 py-2 rounded-xl"
        >
          🔔
        </button>

        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold flex items-center justify-center">
          A
        </div>
      </div>

      {showNotifications && (
        <div className="absolute top-20 right-4 bg-white shadow-xl rounded-xl p-4 w-72 z-50">
          <h3 className="font-bold mb-3">Notifications</h3>

          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-lg">
              New assignment submitted
            </div>

            <div className="bg-slate-50 p-3 rounded-lg">
              Fee payment completed
            </div>

            <div className="bg-slate-50 p-3 rounded-lg">
              Attendance updated
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;