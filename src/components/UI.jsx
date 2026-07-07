import { X } from "lucide-react";

export function StatCard({ label, value, icon: Icon, accent = "navy" }) {
  const accents = {
    navy: "bg-navy-500 text-white",
    gold: "bg-gold-400 text-navy-700",
    teal: "bg-kanga-teal text-white",
    rust: "bg-kanga-rust text-white",
  };
  return (
    <div className="bg-white rounded-xl shadow-card border border-navy-100 p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${accents[accent]}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-display font-semibold text-navy-600 leading-none">{value}</p>
        <p className="text-xs text-navy-300 mt-1">{label}</p>
      </div>
    </div>
  );
}

export function Card({ title, action, children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl shadow-card border border-navy-100 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-100">
          <h3 className="font-display font-semibold text-navy-600 text-sm">{title}</h3>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-navy-900/50" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-100 sticky top-0 bg-white">
          <h3 className="font-display font-semibold text-navy-600">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-navy-50">
            <X size={18} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <label className="block mb-4">
      <span className="block text-xs font-medium text-navy-400 mb-1.5">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full px-3 py-2.5 rounded-lg border border-navy-100 bg-white text-sm text-navy-600 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 transition";
