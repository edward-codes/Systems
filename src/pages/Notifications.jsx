import { Bell, CheckCircle2, XCircle, CalendarClock, UserCheck } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/UI";

const ICONS = {
  Approved: { icon: CheckCircle2, color: "text-emerald-500 bg-emerald-50" },
  Declined: { icon: XCircle, color: "text-rose-500 bg-rose-50" },
  Pending: { icon: CalendarClock, color: "text-amber-500 bg-amber-50" },
  "Waiting for Approval": { icon: CalendarClock, color: "text-blue-500 bg-blue-50" },
};

export default function Notifications() {
  const { appointments } = useAppData();
  const feed = [...appointments]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 10);

  return (
    <Card title="Recent activity">
      <div className="divide-y divide-navy-50">
        {feed.map((a) => {
          const meta = ICONS[a.status] || { icon: Bell, color: "text-navy-400 bg-navy-50" };
          const Icon = meta.icon;
          return (
            <div key={a.id} className="flex items-start gap-3 py-3.5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${meta.color}`}>
                <Icon size={15} />
              </div>
              <div>
                <p className="text-sm text-navy-600">
                  <span className="font-medium">{a.title}</span> is now{" "}
                  <span className="font-medium">{a.status.toLowerCase()}</span>
                </p>
                <p className="text-xs text-navy-300 mt-0.5">
                  {a.department} · {new Date(a.date).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
