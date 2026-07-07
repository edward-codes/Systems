import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  CalendarPlus,
  Users,
  ShieldCheck,
  Building2,
  BarChart3,
  Bell,
  Settings,
  UserCircle,
  Compass,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/appointments/new", label: "New Appointment", icon: CalendarPlus },
  { to: "/calendar", label: "Calendar", icon: Compass },
  { to: "/approvals", label: "Approvals", icon: ShieldCheck },
  { to: "/visitors", label: "Visitors", icon: Users },
  { to: "/departments", label: "Departments", icon: Building2 },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { currentUser } = useAuth();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-navy-900/50 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 z-40 h-screen w-64 shrink-0 bg-navy-500 text-navy-50 flex flex-col transition-transform duration-200
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-lg bg-gold-400 flex items-center justify-center font-display font-bold text-navy-700">
            S
          </div>
          <div>
            <p className="font-display font-semibold text-sm leading-tight">SAMS</p>
            <p className="text-[11px] text-navy-200">Smart Appointment System</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gold-400 text-navy-700"
                    : "text-navy-100 hover:bg-white/10"
                }`
              }
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/profile"
          onClick={onClose}
          className="flex items-center gap-3 px-5 py-4 border-t border-white/10 hover:bg-white/5"
        >
          <UserCircle size={28} className="text-gold-300" />
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{currentUser?.name}</p>
            <p className="text-[11px] text-navy-200 truncate">{currentUser?.role}</p>
          </div>
        </NavLink>
      </aside>
    </>
  );
}
