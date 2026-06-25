import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";

function DashboardLayout({ title, menuItems, children }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Sidebar menuItems={menuItems} />

      <div className="ml-72 flex-1 p-8">
        <Navbar title={title} />
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}

export default DashboardLayout;