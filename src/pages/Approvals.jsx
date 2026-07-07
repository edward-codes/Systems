import { useState } from "react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/UI";
import StatusBadge from "../components/StatusBadge";
import { Check, X, CalendarClock, Mail, AlertTriangle } from "lucide-react";
import { isEmailConfigured } from "../services/emailService";

export default function Approvals() {
  const { appointments, updateAppointmentStatus } = useAppData();
  const queue = appointments.filter((a) =>
    ["Pending", "Waiting for Approval"].includes(a.status)
  );
  const [toast, setToast] = useState(null);
  const emailReady = isEmailConfigured();

  const act = (appt, status) => {
    updateAppointmentStatus(appt.id, status);
    setToast({ name: appt.requesterEmail || appt.requester, status });
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="space-y-5">
      {toast && (
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-lg px-4 py-3">
          <Mail size={16} />
          {emailReady
            ? `Email sent to ${toast.name} — status: ${toast.status}.`
            : `Marked ${toast.status}. Email not sent — EmailJS isn't configured yet (see README).`}
        </div>
      )}
      {!emailReady && (
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs rounded-lg px-4 py-2.5">
          <AlertTriangle size={14} />
          Real email confirmations are off. Add your EmailJS keys to <code>.env</code> to turn them on — see README.
        </div>
      )}

      <Card title={`Pending your approval (${queue.length})`}>
        {queue.length === 0 ? (
          <p className="text-sm text-navy-300 text-center py-10">
            All caught up — nothing waiting for approval right now.
          </p>
        ) : (
          <div className="space-y-3">
            {queue.map((a) => (
              <div
                key={a.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-navy-100 rounded-lg p-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-navy-600 text-sm">{a.title}</p>
                    <StatusBadge status={a.status} />
                  </div>
                  <p className="text-xs text-navy-300">
                    {a.department} · Requested by {a.requester} · with {a.host}
                  </p>
                  <p className="text-xs text-navy-300 flex items-center gap-1 mt-1">
                    <CalendarClock size={12} />
                    {new Date(a.date).toLocaleString([], {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}{" "}
                    · {a.duration} min · {a.type}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => act(a, "Approved")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500 text-white text-xs font-medium hover:bg-emerald-600"
                  >
                    <Check size={14} /> Approve
                  </button>
                  <button
                    onClick={() => act(a, "Rescheduled")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-navy-100 text-navy-500 text-xs font-medium hover:bg-navy-50"
                  >
                    Suggest new time
                  </button>
                  <button
                    onClick={() => act(a, "Declined")}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-50 text-rose-600 text-xs font-medium hover:bg-rose-100"
                  >
                    <X size={14} /> Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
