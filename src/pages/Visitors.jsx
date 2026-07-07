import { useState } from "react";
import { UserPlus, LogOut, QrCode } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import { Card, Modal, Field, inputClass } from "../components/UI";

export default function Visitors() {
  const { visitors, addVisitor, checkOutVisitor, appointments } = useAppData();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    idNumber: "",
    company: "",
    reason: "",
    hostMeeting: "",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    addVisitor(form);
    setForm({ name: "", phone: "", idNumber: "", company: "", reason: "", hostMeeting: "" });
    setOpen(false);
  };

  const onSite = visitors.filter((v) => !v.checkOut);
  const history = visitors.filter((v) => v.checkOut);

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-navy-300">{onSite.length} visitor(s) currently on site</p>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 bg-gold-400 text-navy-700 text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-gold-300"
        >
          <UserPlus size={16} /> Register visitor
        </button>
      </div>

      <Card title="Currently checked in">
        {onSite.length === 0 ? (
          <p className="text-sm text-navy-300 text-center py-8">No visitors on site right now.</p>
        ) : (
          <div className="space-y-3">
            {onSite.map((v) => (
              <div key={v.id} className="flex items-center justify-between border border-navy-100 rounded-lg p-3.5">
                <div>
                  <p className="text-sm font-medium text-navy-600">{v.name}</p>
                  <p className="text-xs text-navy-300">
                    {v.company} · {v.phone} · {v.reason}
                  </p>
                  <p className="text-[11px] text-navy-300 mt-0.5">
                    Checked in {new Date(v.checkIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg border border-navy-100 hover:bg-navy-50" title="Print badge">
                    <QrCode size={15} className="text-navy-400" />
                  </button>
                  <button
                    onClick={() => checkOutVisitor(v.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-navy-500 text-white text-xs font-medium hover:bg-navy-600"
                  >
                    <LogOut size={13} /> Check out
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card title="Visit history">
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="text-left text-xs text-navy-300 border-b border-navy-100">
                <th className="px-5 py-3 font-medium">Visitor</th>
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Reason</th>
                <th className="px-5 py-3 font-medium">Check-in</th>
                <th className="px-5 py-3 font-medium">Check-out</th>
              </tr>
            </thead>
            <tbody>
              {history.map((v) => (
                <tr key={v.id} className="border-b border-navy-50">
                  <td className="px-5 py-3 font-medium text-navy-600">{v.name}</td>
                  <td className="px-5 py-3 text-navy-400">{v.company}</td>
                  <td className="px-5 py-3 text-navy-400">{v.reason}</td>
                  <td className="px-5 py-3 text-navy-400">{new Date(v.checkIn).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}</td>
                  <td className="px-5 py-3 text-navy-400">{new Date(v.checkOut).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Register a visitor">
        <form onSubmit={handleSubmit}>
          <Field label="Full name">
            <input required className={inputClass} value={form.name} onChange={update("name")} />
          </Field>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Phone number">
              <input required className={inputClass} value={form.phone} onChange={update("phone")} placeholder="+255 7XX XXX XXX" />
            </Field>
            <Field label="National ID / Passport">
              <input required className={inputClass} value={form.idNumber} onChange={update("idNumber")} />
            </Field>
          </div>
          <Field label="Company / organization">
            <input className={inputClass} value={form.company} onChange={update("company")} />
          </Field>
          <Field label="Reason for visit">
            <input required className={inputClass} value={form.reason} onChange={update("reason")} />
          </Field>
          <Field label="Linked appointment (optional)">
            <select className={inputClass} value={form.hostMeeting} onChange={update("hostMeeting")}>
              <option value="">— None —</option>
              {appointments.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.id} · {a.title}
                </option>
              ))}
            </select>
          </Field>
          <button type="submit" className="w-full py-3 rounded-lg bg-navy-500 text-white font-medium text-sm hover:bg-navy-600 mt-2">
            Check in visitor
          </button>
        </form>
      </Modal>
    </div>
  );
}
