import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import { useAuth } from "../context/AuthContext";
import { DEPARTMENTS } from "../data/seed";
import { Card, Field, inputClass } from "../components/UI";

const MEETING_TYPES = ["Physical", "Online", "Phone Call"];
const PRIORITIES = ["Low", "Medium", "High"];

export default function NewAppointment() {
  const { addAppointment } = useAppData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(null);

  const [form, setForm] = useState({
    title: "",
    purpose: "",
    department: DEPARTMENTS[0],
    host: "",
    room: "",
    type: "Physical",
    date: "",
    time: "",
    duration: 30,
    priority: "Medium",
    notes: "",
    requesterEmail: currentUser?.email || "",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const dateTime = new Date(`${form.date}T${form.time || "09:00"}`).toISOString();
    const id = addAppointment({
      title: form.title,
      purpose: form.purpose,
      department: form.department,
      host: form.host,
      room: form.room || "-",
      type: form.type,
      date: dateTime,
      duration: Number(form.duration),
      priority: form.priority,
      requester: currentUser?.name,
      requesterEmail: form.requesterEmail,
      notes: form.notes,
    });
    setSubmitted(id);
  };

  if (submitted) {
    return (
      <Card className="max-w-lg mx-auto text-center py-10">
        <CheckCircle2 className="mx-auto text-emerald-500 mb-4" size={44} />
        <h2 className="font-display font-semibold text-lg text-navy-600 mb-1">
          Appointment request sent
        </h2>
        <p className="text-sm text-navy-300 mb-6">
          {submitted} is now pending approval. We'll email {form.requesterEmail} the moment it's
          approved, declined, or rescheduled.
        </p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => navigate("/appointments")}
            className="px-4 py-2.5 rounded-lg bg-navy-500 text-white text-sm font-medium hover:bg-navy-600"
          >
            View appointments
          </button>
          <button
            onClick={() => setSubmitted(null)}
            className="px-4 py-2.5 rounded-lg border border-navy-100 text-navy-500 text-sm font-medium hover:bg-navy-50"
          >
            Book another
          </button>
        </div>
      </Card>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card title="Request a new appointment">
        <form onSubmit={handleSubmit}>
          <Field label="Meeting title">
            <input required className={inputClass} value={form.title} onChange={update("title")} placeholder="e.g. Budget review with Finance" />
          </Field>

          <Field label="Your email (for confirmation)">
            <input
              required
              type="email"
              className={inputClass}
              value={form.requesterEmail}
              onChange={update("requesterEmail")}
              placeholder="you@company.co.tz"
            />
          </Field>

          <Field label="Purpose / description">
            <textarea
              required
              rows={3}
              className={inputClass}
              value={form.purpose}
              onChange={update("purpose")}
              placeholder="Briefly describe what this meeting is about"
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Department">
              <select className={inputClass} value={form.department} onChange={update("department")}>
                {DEPARTMENTS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </Field>
            <Field label="Person to meet">
              <input required className={inputClass} value={form.host} onChange={update("host")} placeholder="e.g. Eng. Joseph Kileo" />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Meeting type">
              <select className={inputClass} value={form.type} onChange={update("type")}>
                {MEETING_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Room / link">
              <input className={inputClass} value={form.room} onChange={update("room")} placeholder="e.g. Boardroom A or Google Meet" />
            </Field>
          </div>

          <div className="grid sm:grid-cols-3 gap-x-4">
            <Field label="Preferred date">
              <input required type="date" className={inputClass} value={form.date} onChange={update("date")} />
            </Field>
            <Field label="Preferred time">
              <input required type="time" className={inputClass} value={form.time} onChange={update("time")} />
            </Field>
            <Field label="Duration (min)">
              <input type="number" min={10} step={5} className={inputClass} value={form.duration} onChange={update("duration")} />
            </Field>
          </div>

          <Field label="Priority">
            <div className="flex gap-2">
              {PRIORITIES.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setForm((f) => ({ ...f, priority: p }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    form.priority === p
                      ? "bg-navy-500 text-white border-navy-500"
                      : "bg-white text-navy-400 border-navy-100 hover:border-navy-300"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Additional notes (optional)">
            <textarea rows={2} className={inputClass} value={form.notes} onChange={update("notes")} placeholder="Anything the approver should know" />
          </Field>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gold-400 text-navy-700 font-medium text-sm hover:bg-gold-300 transition mt-2"
          >
            Submit for approval
          </button>
        </form>
      </Card>
    </div>
  );
}
