import { Link } from "react-router-dom";
import {
    FaUserGraduate,
    FaUsers,
    FaChalkboardTeacher,
    FaChartLine,
    FaSchool,
    FaMoneyBillWave,
    FaClipboardCheck,
    FaBus,
    FaFileAlt,
    FaBook,
    FaBolt,
    FaClock,
    FaShieldAlt
} from "react-icons/fa";

function LandingPage() {
    const portals = [
        {
            title: "Student Portal",
            desc: "Assignments, attendance, grades, timetable, and notices.",
            path: "/student",
            color: "from-blue-500 to-indigo-600",
            icon: <FaUserGraduate size={28} />,
        },
        {
            title: "Parent Portal",
            desc: "Track fees, child progress, transport, and notices.",
            path: "/parent",
            color: "from-green-500 to-emerald-600",
            icon: <FaUsers size={28} />,
        },
        {
            title: "Teacher Dashboard",
            desc: "Manage attendance, assignments, grades, and analytics.",
            path: "/teacher",
            color: "from-purple-500 to-violet-600",
            icon: <FaChalkboardTeacher size={28} />,
        },
        {
            title: "Admin Dashboard",
            desc: "Complete school management with reports and analytics.",
            path: "/admin",
            color: "from-orange-500 to-red-500",
            icon: <FaChartLine size={28} />,
        },
    ];


    const stats = [
        { value: "1000+", label: "Student Capacity", icon: <FaUserGraduate /> },
        { value: "50+", label: "Class Sections", icon: <FaSchool /> },
        { value: "30+", label: "Subject Modules", icon: <FaChalkboardTeacher /> },
        { value: "100%", label: "Digital Fee Tracking", icon: <FaMoneyBillWave /> },
    ];
    const features = [
        { title: "Attendance Automation", icon: <FaClipboardCheck /> },
        { title: "Assignment Tracking", icon: <FaBook /> },
        { title: "Grade Analytics", icon: <FaChartLine /> },
        { title: "Fee Management", icon: <FaMoneyBillWave /> },
        { title: "Transport Monitoring", icon: <FaBus /> },
        { title: "Smart Reports", icon: <FaFileAlt /> },
    ];

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f7fa] text-slate-800 scroll-smooth">
            {/* Navbar */}
            <nav className="flex justify-between items-center px-10 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-md">
                        <FaSchool size={22} />
                    </div>

                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                        Digital School Portal
                    </h1>
                </div>

                <div className="flex gap-6 items-center">
                    <a href="#features" className="hover:text-blue-600 transition">Features</a>
                    <a href="#portals" className="hover:text-blue-600 transition">Portals</a>
                    <button className="bg-blue-500 text-white px-5 py-2 rounded-xl shadow-md hover:bg-blue-600 transition">
                        Book Demo
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <section className="px-10 py-20 text-center">
                <h1 className="text-6xl font-bold leading-tight max-w-5xl mx-auto">
                    Transform Your School with a Complete{" "}
                    <span className="text-blue-600">Digital Ecosystem</span>
                </h1>

                <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
                    One intelligent platform connecting students, parents, teachers,
                    and administrators with real-time data, analytics, and automation.
                </p>

                <div className="mt-10 flex justify-center gap-5">
                    {/* Fixed: Added scroll handler to trigger navigation to #portals */}
                    <button
                        onClick={() => scrollToSection("portals")}
                        className="bg-blue-500 text-white px-8 py-4 rounded-2xl shadow-md hover:bg-blue-600 transition cursor-pointer"
                    >
                        Explore Platform
                    </button>

                    <button className="bg-[#f8fafc] px-8 py-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
                        Request Demo
                    </button>
                </div>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-10 py-1">
                {stats.map((item, idx) => (
                    <div
                        key={idx}
                        className="p-6 rounded-3xl bg-[#f8fafc] border border-slate-200 shadow-sm hover:shadow-md transition"
                    >
                        <div className="flex items-center justify-center gap-3 mb-3">
                            <span className="text-blue-500 text-3xl">{item.icon}</span>
                            <h2 className="text-4xl font-bold text-slate-800">
                                {item.value}
                            </h2>
                        </div>

                        <p className="text-center text-slate-500 font-medium">
                            {item.label}
                        </p>
                    </div>
                ))}
            </section>

            {/* Features */}
            <section id="features" className="px-10 py-20">
                <h2 className="text-4xl font-bold text-center mb-14">
                    Core Platform Features
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="rounded-3xl bg-[#f8fafc] border border-slate-200 shadow-sm p-8 text-center hover:shadow-md transition"
                        >
                            <div className="text-blue-500 text-4xl mb-4 flex justify-center">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-semibold">{feature.title}</h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Portals Target Section */}
            <section id="portals" className="px-10 py-20">
                <h2 className="text-4xl font-bold text-center mb-14">
                    Explore Portals
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {portals.map((portal, idx) => (
                        <Link key={idx} to={portal.path}>
                            <div className="bg-[#f8fafc] rounded-3xl shadow-sm p-8 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-slate-200">
                                <div
                                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${portal.color} mb-5 flex items-center justify-center text-white shadow-md`}
                                >
                                    {portal.icon}
                                </div>

                                <h3 className="text-2xl font-bold">{portal.title}</h3>
                                <p className="text-slate-600 mt-3">{portal.desc}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="px-10 py-20">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl p-16 text-center text-white shadow-lg">
                    <h2 className="text-4xl font-bold">
                        Ready to Digitize Your School?
                    </h2>

                    <p className="mt-4 text-lg text-blue-100">
                        Simplify operations, improve communication, and empower education.
                    </p>

                    <button className="mt-8 bg-white text-blue-700 px-8 py-4 rounded-2xl font-bold shadow-md hover:shadow-lg transition">
                        Request Demo
                    </button>
                </div>
            </section>

            <footer className="text-center py-8 text-slate-500">
                © 2026 Digital School Ecosystem Portal
            </footer>
        </div>
    );
}

export default LandingPage;