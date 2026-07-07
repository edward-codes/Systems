import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Filter } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import StatusBadge from "../components/StatusBadge";
import { Card } from "../components/UI";

const STATUSES = [
  "All",
  "Pending",
  "Waiting for Approval",
  "Approved",
  "Rescheduled",
  "Declined",
  "Completed",
  "Cancelled",
  "Expired",
];

export default function Appointments() {
  const { appointments } = useAppData();
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      const matchesStatus = status === "All" || a.status === status;
      const matchesQuery =
        !query ||
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.id.toLowerCase().includes(query.toLowerCase()) ||
        a.department.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [appointments, status, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                status === s
                  ? "bg-navy-500 text-white border-navy-500"
                  : "bg-white text-navy-400 border-navy-100 hover:border-navy-300"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <Link
          to="/appointments/new"
          className="inline-flex items-center gap-2 bg-gold-400 text-navy-700 text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-gold-300 transition shrink-0"
        >
          <Plus size={16} /> New Appointment
        </Link>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Filter size={15} className="text-navy-300" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, ID, or department..."
            className="flex-1 text-sm outline-none placeholder:text-navy-300"
          />
        </div>

        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="text-left text-xs text-navy-300 border-b border-navy-100">
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Department</th>
                <th className="px-5 py-3 font-medium">Host</th>
                <th className="px-5 py-3 font-medium">Date &amp; time</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b border-navy-50 hover:bg-navy-50/40">
                  <td className="px-5 py-3 text-navy-300 font-mono text-xs">{a.id}</td>
                  <td className="px-5 py-3 font-medium text-navy-600">{a.title}</td>
                  <td className="px-5 py-3 text-navy-400">{a.department}</td>
                  <td className="px-5 py-3 text-navy-400">{a.host}</td>
                  <td className="px-5 py-3 text-navy-400">
                    {new Date(a.date).toLocaleString([], {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-5 py-3 text-navy-400">{a.type}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={a.status} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-navy-300 text-sm">
                    No appointments match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
