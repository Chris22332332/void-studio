import { useToast } from "@/hooks/useToast";
import { X } from "lucide-react";

const borderColor: Record<string, string> = {
  success: "border-l-green-500",
  error: "border-l-red-500",
  info: "border-l-blue-500",
  warning: "border-l-yellow-500",
};

const iconColor: Record<string, string> = {
  success: "text-green-400",
  error: "text-red-400",
  info: "text-blue-400",
  warning: "text-yellow-400",
};

const _icons: Record<string, string> = {
  success: "checkmark",
  error: "times",
  info: "info",
  warning: "warn",
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      data-ocid="toast_container"
      className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          data-ocid="toast.item"
          className={[
            "pointer-events-auto flex items-start gap-3 rounded-lg border border-white/10",
            "border-l-4",
            borderColor[toast.type],
            "bg-[#16161e]/95 backdrop-blur-sm px-4 py-3 shadow-xl",
            "animate-[toast-slide-in_0.3s_ease_forwards]",
          ].join(" ")}
        >
          <span
            className={`text-sm font-bold mt-0.5 flex-shrink-0 ${iconColor[toast.type]}`}
          >
            {toast.type === "success" && "✓"}
            {toast.type === "error" && "✗"}
            {toast.type === "info" && "i"}
            {toast.type === "warning" && "!"}
          </span>
          <p className="flex-1 text-sm text-slate-100 leading-relaxed">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            className="flex-shrink-0 text-slate-500 hover:text-slate-200 transition-colors mt-0.5"
            aria-label="Close notification"
            data-ocid="toast.close_button"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
