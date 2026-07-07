import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const TITLES = {
  "/": "Dashboard",
  "/appointments": "Appointments",
  "/appointments/new": "New Appointment",
  "/calendar": "Calendar",
  "/approvals": "Approvals",
  "/visitors": "Visitor Management",
  "/departments": "Departments",
  "/reports": "Reports",
  "/notifications": "Notifications",
  "/settings": "Settings",
  "/profile": "My Profile",
};

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const title = TITLES[location.pathname] || "SAMS";

  return (
    <div className="flex min-h-screen bg-[#F7F5F1]">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar onMenuClick={() => setOpen(true)} title={title} />
        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
