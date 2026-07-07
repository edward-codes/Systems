import { CalendarClock, Hourglass, CheckCircle2, Users2, CalendarPlus } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { useAppData } from "../context/AppDataContext";
import { StatCard, Card } from "../components/UI";
import StatusBadge from "../components/StatusBadge";
import { DEPARTMENTS } from "../data/seed";
import { Link } from "react-router-dom";

const COLORS = ["#12233d", "#e0a458", "#1c6e6e", "#b3502b", "#7e99bd", "#c9863a"];

export default function Dashboard() {
  const { appointments, visitors } = useAppData();

  const isToday = (d) => new Date(d).toDateString() === new Date().toDateString();
  const todays = appointments.filter((a) => isToday(a.date));
  const pending = appointments.filter((a) =>
    ["Pending", "Waiting for Approval"].includes(a.status)
  );
  const completed = appointments.filter((a) => a.status === "Completed");
  const activeVisitors = visitors.filter((v) => !v.checkOut);

  const deptData = DEPARTMENTS.map((d) => ({
    name: d,
    count: appointments.filter((a) => a.department === d).length,
  })).filter((d) => d.count > 0);

  const statusData = ["Pending", "Approved", "Completed", "Cancelled"].map((s) => ({
    name: s,
    value: appointments.filter((a) => a.status === s).length,
  })).filter((s) => s.value > 0);

  if (appointments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24 bg-white rounded-xl border border-navy-100 shadow-card">
        <div className="w-14 h-14 rounded-full bg-navy-50 flex items-center justify-center mb-4">
          <CalendarPlus size={26} className="text-navy-500" />
        </div>
        <h2 className="font-display font-semibold text-navy-600 text-lg mb-1">
          No appointments yet
        </h2>
        <p className="text-sm text-navy-300 max-w-sm mb-6">
          Once appointments are booked, you'll see today's schedule, department
          activity, and approval status here.
        </p>
        <Link
          to="/appointments/new"
          className="inline-flex items-center gap-2 bg-gold-400 text-navy-700 text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-gold-300 transition"
        >
          <CalendarPlus size={16} /> Book the first appointment
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today's appointments" value={todays.length} icon={CalendarClock} accent="navy" />
        <StatCard label="Pending approvals" value={pending.length} icon={Hourglass} accent="gold" />
        <StatCard label="Completed" value={completed.length} icon={CheckCircle2} accent="teal" />
        <StatCard label="Visitors on site" value={activeVisitors.length} icon={Users2} accent="rust" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Appointments by department" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={deptData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#7e99bd" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#7e99bd" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "#f7f5f1" }} />
              <Bar dataKey="count" fill="#12233d" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Status overview">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {statusData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {statusData.map((s, i) => (
              <div key={s.name} className="flex items-center gap-1.5 text-xs text-navy-400">
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                {s.name}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card
        title="Today's schedule"
        action={
          <Link to="/appointments" className="text-xs font-medium text-gold-600 hover:underline">
            View all
          </Link>
        }
      >
        {todays.length === 0 ? (
          <p className="text-sm text-navy-300 text-center py-8">No appointments scheduled for today.</p>
        ) : (
          <div className="divide-y divide-navy-100">
            {todays.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-navy-600">{a.title}</p>
                  <p className="text-xs text-navy-300">
                    {a.department} · {new Date(a.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} · {a.room}
                  </p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
