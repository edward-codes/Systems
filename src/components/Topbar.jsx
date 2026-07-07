import { Menu, Bell, LogOut, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Habari za asubuhi";
  if (h < 17) return "Habari za mchana";
  return "Habari za jioni";
}

export default function Topbar({ onMenuClick, title }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-navy-100">
      <div className="flex items-center justify-between gap-4 px-4 lg:px-8 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-navy-50"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="text-xs text-navy-300 font-medium">
              {greeting()}, {currentUser?.name?.split(" ")[0]}
            </p>
            <h1 className="text-lg font-display font-semibold text-navy-600">{title}</h1>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 bg-navy-50 rounded-lg px-3 py-2 w-72">
          <Search size={16} className="text-navy-300" />
          <input
            placeholder="Search appointments, visitors..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-navy-300"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-lg hover:bg-navy-50" aria-label="Notifications">
            <Bell size={19} className="text-navy-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold-400" />
          </button>
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="flex items-center gap-1.5 text-sm text-navy-400 hover:text-navy-600 px-3 py-2 rounded-lg hover:bg-navy-50"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
