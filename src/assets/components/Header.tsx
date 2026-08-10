import { NavLink, useLocation } from "react-router-dom";
import { FaHome, FaTable, FaClipboardList } from "react-icons/fa";

function Header(){
    const location = useLocation();
    const isHomePage = location.pathname === "/";

    const navItems = isHomePage
        ? [{ to: "/", label: "Home", icon: FaHome }]
        : [
            { to: "/", label: "Home", icon: FaHome },
            { to: "/students/table", label: "Student Table", icon: FaTable },
            {to: "reports", label:"Report", icon:FaClipboardList }
        ];

    return(
        <header className="border-b border-slate-200 fixed top-0 bg-white/90 w-full z-1000 shadow-sm backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                <div>
                    <h1 className="text-xl font-bold text-slate-900">Student Management System</h1>
                    <p className="text-sm text-slate-500">A polished experience for student records</p>
                </div>
                <nav className="flex flex-wrap items-center gap-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`
                                }
                            >
                                <Icon className="mr-1 inline" />
                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
export default Header;