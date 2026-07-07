import { useAuth } from "../context/AuthContext";
import { Card, Field, inputClass } from "../components/UI";
import { UserCircle } from "lucide-react";

export default function Profile() {
  const { currentUser } = useAuth();

  return (
    <div className="max-w-xl">
      <Card>
        <div className="flex items-center gap-4 mb-6">
          <UserCircle size={56} className="text-navy-300" />
          <div>
            <h2 className="font-display font-semibold text-navy-600 text-lg">{currentUser?.name}</h2>
            <p className="text-sm text-navy-300">{currentUser?.role} · {currentUser?.department}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Full name">
            <input className={inputClass} defaultValue={currentUser?.name} />
          </Field>
          <Field label="Email">
            <input className={inputClass} defaultValue={currentUser?.email} disabled />
          </Field>
          <Field label="Phone number">
            <input className={inputClass} defaultValue={currentUser?.phone} />
          </Field>
          <Field label="Department">
            <input className={inputClass} defaultValue={currentUser?.department} disabled />
          </Field>
        </div>

        <button className="px-5 py-2.5 rounded-lg bg-navy-500 text-white text-sm font-medium hover:bg-navy-600 mt-2">
          Update profile
        </button>
      </Card>
    </div>
  );
}
