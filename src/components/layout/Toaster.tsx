import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToastStore } from '@/store/toastStore';

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
};

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[130] flex flex-col items-center gap-2 px-4 sm:bottom-7"
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.variant];
        return (
          <div
            key={toast.id}
            className="toast-in pointer-events-auto flex w-full max-w-[400px] items-start gap-3 border border-ivory/10 bg-espresso px-4 py-3.5 text-ivory shadow-[0_20px_55px_rgba(10,5,2,0.35)]"
          >
            <Icon
              size={18}
              aria-hidden="true"
              className={`mt-0.5 shrink-0 ${toast.variant === 'error' ? 'text-[#f2a48f]' : 'text-caramel'}`}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ivory/62">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="-mr-1.5 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center text-ivory/55 transition-colors hover:bg-ivory/10 hover:text-ivory"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
