import { Link, NavLink } from "react-router-dom";

function Sidebar({ menuItems = [] }) {
  return (
    <div className="w-72 h-screen bg-slate-950 text-white px-6 py-8 fixed left-0 top-0 shadow-2xl border-r border-slate-800">
      <Link to="/">
        <div className="mb-12 cursor-pointer">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            School Portal
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Digital Ecosystem
          </p>
        </div>
      </Link>

      <div className="space-y-2">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            end={item.path === "/student" || item.path === "/admin" || item.path === "/parent" || item.path === "/teacher"}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${isActive
                ? "bg-blue-600 text-white shadow-lg"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;