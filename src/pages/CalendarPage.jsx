import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/UI";
import { STATUS_STYLES } from "../data/seed";

function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function endOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

export default function CalendarPage() {
  const { appointments } = useAppData();
  const [cursor, setCursor] = useState(new Date());

  const grid = useMemo(() => {
    const first = startOfMonth(cursor);
    const last = endOfMonth(cursor);
    const startWeekday = first.getDay();
    const days = [];
    for (let i = 0; i < startWeekday; i++) days.push(null);
    for (let d = 1; d <= last.getDate(); d++) {
      days.push(new Date(cursor.getFullYear(), cursor.getMonth(), d));
    }
    return days;
  }, [cursor]);

  const apptsFor = (date) =>
    date &&
    appointments.filter((a) => new Date(a.date).toDateString() === date.toDateString());

  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-semibold text-navy-600">
          {cursor.toLocaleString("default", { month: "long", year: "numeric" })}
        </h2>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
            className="p-2 rounded-lg hover:bg-navy-50"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            onClick={() => setCursor(new Date())}
            className="px-3 py-1.5 text-xs font-medium rounded-lg hover:bg-navy-50 text-navy-400"
          >
            Today
          </button>
          <button
            onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
            className="p-2 rounded-lg hover:bg-navy-50"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-navy-300 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {grid.map((date, i) => {
          const items = apptsFor(date) || [];
          const isToday = date && date.toDateString() === new Date().toDateString();
          return (
            <div
              key={i}
              className={`min-h-[92px] rounded-lg border p-1.5 text-left ${
                date ? "border-navy-100 bg-white" : "border-transparent"
              } ${isToday ? "ring-2 ring-gold-300" : ""}`}
            >
              {date && (
                <>
                  <p className={`text-[11px] font-medium mb-1 ${isToday ? "text-gold-600" : "text-navy-300"}`}>
                    {date.getDate()}
                  </p>
                  <div className="space-y-1">
                    {items.slice(0, 2).map((a) => (
                      <div
                        key={a.id}
                        title={a.title}
                        className={`text-[10px] px-1.5 py-0.5 rounded truncate border ${STATUS_STYLES[a.status]}`}
                      >
                        {a.title}
                      </div>
                    ))}
                    {items.length > 2 && (
                      <p className="text-[10px] text-navy-300">+{items.length - 2} more</p>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
