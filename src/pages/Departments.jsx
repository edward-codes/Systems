import { Building2 } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import { DEPARTMENTS } from "../data/seed";
import { Card } from "../components/UI";

export default function Departments() {
  const { appointments } = useAppData();

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {DEPARTMENTS.map((dept) => {
        const items = appointments.filter((a) => a.department === dept);
        const pending = items.filter((a) => ["Pending", "Waiting for Approval"].includes(a.status));
        return (
          <Card key={dept}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-navy-50 flex items-center justify-center">
                <Building2 size={18} className="text-navy-500" />
              </div>
              <div>
                <p className="font-medium text-navy-600">{dept}</p>
                <p className="text-xs text-navy-300">{items.length} total appointments</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-navy-400 border-t border-navy-100 pt-3">
              <span>{pending.length} pending</span>
              <span>{items.filter((a) => a.status === "Completed").length} completed</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
