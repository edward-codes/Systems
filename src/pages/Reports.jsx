import { useState } from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import { Card, Field, inputClass } from "../components/UI";
import { DEPARTMENTS } from "../data/seed";

function toCSV(rows) {
  const header = Object.keys(rows[0] || {}).join(",");
  const body = rows.map((r) => Object.values(r).join(",")).join("\n");
  return `${header}\n${body}`;
}

export default function Reports() {
  const { appointments } = useAppData();
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = appointments.filter(
    (a) => (department === "All" || a.department === department) && (status === "All" || a.status === status)
  );

  const downloadCSV = () => {
    const rows = filtered.map((a) => ({
      id: a.id,
      title: a.title,
      department: a.department,
      host: a.host,
      requester: a.requester,
      date: a.date,
      status: a.status,
    }));
    const blob = new Blob([toCSV(rows)], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sams-appointments-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <Card title="Generate report">
        <div className="grid sm:grid-cols-3 gap-x-4">
          <Field label="Department">
            <select className={inputClass} value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option>All</option>
              {DEPARTMENTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
              {["All", "Pending", "Approved", "Completed", "Cancelled", "Declined"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <div className="flex items-end gap-2">
            <button
              onClick={downloadCSV}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-navy-500 text-white text-sm font-medium hover:bg-navy-600"
            >
              <FileSpreadsheet size={16} /> Export CSV
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-navy-100 text-navy-500 text-sm font-medium hover:bg-navy-50"
            >
              <FileText size={16} /> Export PDF
            </button>
          </div>
        </div>
      </Card>

      <Card title={`Results (${filtered.length})`} action={<Download size={15} className="text-navy-300" />}>
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="text-left text-xs text-navy-300 border-b border-navy-100">
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Department</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b border-navy-50">
                  <td className="px-5 py-3 font-mono text-xs text-navy-300">{a.id}</td>
                  <td className="px-5 py-3 font-medium text-navy-600">{a.title}</td>
                  <td className="px-5 py-3 text-navy-400">{a.department}</td>
                  <td className="px-5 py-3 text-navy-400">{new Date(a.date).toLocaleDateString()}</td>
                  <td className="px-5 py-3 text-navy-400">{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
