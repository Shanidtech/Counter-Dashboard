import { AlertTriangle, CheckCircle2, X } from "lucide-react";

function Toast({ toast, onClose }) {
  if (!toast) {
    return null;
  }

  const appearance = {
    success: {
      icon: CheckCircle2,
      container: "border-emerald-400/30 bg-emerald-500/15 text-emerald-100",
    },
    warning: {
      icon: AlertTriangle,
      container: "border-amber-400/30 bg-amber-500/15 text-amber-100",
    },
    error: {
      icon: AlertTriangle,
      container: "border-red-400/30 bg-red-500/15 text-red-100",
    },
  }[toast.type] ?? {
    icon: AlertTriangle,
    container: "border-red-400/30 bg-red-500/15 text-red-100",
  };
  const ToastIcon = appearance.icon;

  return (
    <div
      role={toast.type === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`fixed right-5 top-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur ${appearance.container}`}
    >
      <ToastIcon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p className="flex-1 text-sm font-medium">{toast.message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="rounded-lg p-1 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export default Toast;
