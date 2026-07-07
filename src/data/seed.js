export const DEPARTMENTS = [
  "Directorate",
  "HR",
  "Finance",
  "Procurement",
  "Safety",
  "IT",
  "Workshop",
  "Reception",
  "Transport",
];

export const ROLES = [
  "Super Admin",
  "General Director",
  "Managing Director",
  "Head of Operations",
  "Department Manager",
  "HR Officer",
  "Receptionist",
  "Documentation Officer",
  "Safety Officer",
  "Procurement Officer",
  "Finance/Accounts",
  "Transport Coordinator",
  "IT Administrator",
  "Employee",
  "Visitor/External Client",
];

export const STATUS_STYLES = {
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  "Waiting for Approval": "bg-blue-100 text-blue-800 border-blue-200",
  Approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Rescheduled: "bg-purple-100 text-purple-800 border-purple-200",
  Declined: "bg-rose-100 text-rose-800 border-rose-200",
  Completed: "bg-slate-200 text-slate-700 border-slate-300",
  Cancelled: "bg-rose-100 text-rose-800 border-rose-200",
  Expired: "bg-stone-200 text-stone-700 border-stone-300",
};

// The system starts empty — no placeholder people, appointments, or visitors.
// The first person to register becomes the Super Admin automatically.
export const DEFAULT_USERS = [];
export const DEFAULT_APPOINTMENTS = [];
export const DEFAULT_VISITORS = [];
