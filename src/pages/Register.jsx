import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, Phone, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { DEPARTMENTS, ROLES } from "../data/seed";

export default function Register() {
  const { register, error, users } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const isFirstUser = users.length === 0;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: ROLES[ROLES.length - 2], // "Employee"
    department: DEPARTMENTS[0],
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (register(form)) navigate("/");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-navy-500">
      <div className="hidden lg:flex flex-col justify-between p-12 text-navy-50 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #E0A458 0, #E0A458 2px, transparent 2px, transparent 22px)",
          }}
        />
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gold-400 flex items-center justify-center font-display font-bold text-navy-700">
            S
          </div>
          <span className="font-display font-semibold">SAMS</span>
        </div>
        <div className="relative z-10 max-w-md">
          <p className="text-gold-300 text-sm font-medium mb-3 tracking-wide">JIUNGE · GET STARTED</p>
          <h1 className="text-4xl font-display font-semibold leading-tight mb-4">
            Set up your organization's appointment system in minutes.
          </h1>
          <p className="text-navy-200 text-sm leading-relaxed">
            The first account you create becomes the Super Admin, with full
            control over departments, roles, and approval workflows.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-2 text-navy-200 text-xs">
          <ShieldCheck size={16} className="text-gold-300" />
          Your data stays on this device until connected to a database
        </div>
      </div>

      <div className="flex items-center justify-center p-6 bg-[#F7F5F1]">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-lg bg-gold-400 flex items-center justify-center font-display font-bold text-navy-700">
              S
            </div>
            <span className="font-display font-semibold text-navy-600">SAMS</span>
          </div>

          <h2 className="text-2xl font-display font-semibold text-navy-600 mb-1">
            {isFirstUser ? "Create your admin account" : "Create your account"}
          </h2>
          <p className="text-sm text-navy-300 mb-6">
            {isFirstUser
              ? "You're setting this system up for the first time."
              : "Join your organization's workspace."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-navy-400 mb-1.5">Full name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Jina lako kamili"
                  className="w-full pl-9 pr-3 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-navy-400 mb-1.5">Work email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@company.co.tz"
                  className="w-full pl-9 pr-3 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 transition"
                />
              </div>
              <p className="text-[11px] text-navy-300 mt-1">
                Approval and confirmation emails will be sent here.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-navy-400 mb-1.5">Phone number</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
                <input
                  required
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+255 7XX XXX XXX"
                  className="w-full pl-9 pr-3 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 transition"
                />
              </div>
            </div>

            {!isFirstUser && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-navy-400 mb-1.5">Role</label>
                  <select
                    value={form.role}
                    onChange={update("role")}
                    className="w-full px-3 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400"
                  >
                    {ROLES.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy-400 mb-1.5">Department</label>
                  <select
                    value={form.department}
                    onChange={update("department")}
                    className="w-full px-3 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-navy-400 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={form.password}
                  onChange={update("password")}
                  placeholder="At least 6 characters"
                  className="w-full pl-9 pr-10 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-300 hover:text-navy-500"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-navy-500 text-white font-medium text-sm hover:bg-navy-600 transition shadow-card"
            >
              {isFirstUser ? "Create admin account" : "Create account"}
            </button>
          </form>

          <p className="text-sm text-navy-300 mt-6 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-gold-600 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
