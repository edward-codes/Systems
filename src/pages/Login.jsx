import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, error, users } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(email, password)) navigate("/");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-navy-500">
      {/* Left: brand panel */}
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
          <p className="text-gold-300 text-sm font-medium mb-3 tracking-wide">
            KARIBU · WELCOME
          </p>
          <h1 className="text-4xl font-display font-semibold leading-tight mb-4">
            Every appointment, approved the way your organization actually works.
          </h1>
          <p className="text-navy-200 text-sm leading-relaxed">
            Multi-level approvals, visitor check-in, and departmental scheduling —
            built for how offices in Tanzania run, from HR to the Director's office.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-navy-200 text-xs">
          <ShieldCheck size={16} className="text-gold-300" />
          Role-based access · Audit logged · EAT timezone
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-6 bg-[#F7F5F1]">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-lg bg-gold-400 flex items-center justify-center font-display font-bold text-navy-700">
              S
            </div>
            <span className="font-display font-semibold text-navy-600">SAMS</span>
          </div>

          <h2 className="text-2xl font-display font-semibold text-navy-600 mb-1">
            Sign in to your account
          </h2>
          <p className="text-sm text-navy-300 mb-8">Enter your work email and password.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-navy-400 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.co.tz"
                  className="w-full pl-9 pr-3 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-navy-400 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-3 rounded-lg border border-navy-100 bg-white text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-300 hover:text-navy-500"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-navy-400">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember((r) => !r)}
                  className="rounded border-navy-200"
                />
                Remember me
              </label>
              <button type="button" className="text-gold-600 font-medium hover:underline">
                Forgot password?
              </button>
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
              Sign in
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-navy-100 text-center">
            {users.length === 0 ? (
              <>
                <p className="text-sm text-navy-400 mb-2">No account yet on this device.</p>
                <Link
                  to="/register"
                  className="text-sm font-medium text-gold-600 hover:underline"
                >
                  Create the first admin account →
                </Link>
              </>
            ) : (
              <p className="text-sm text-navy-300">
                Don't have an account?{" "}
                <Link to="/register" className="text-gold-600 font-medium hover:underline">
                  Register
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
