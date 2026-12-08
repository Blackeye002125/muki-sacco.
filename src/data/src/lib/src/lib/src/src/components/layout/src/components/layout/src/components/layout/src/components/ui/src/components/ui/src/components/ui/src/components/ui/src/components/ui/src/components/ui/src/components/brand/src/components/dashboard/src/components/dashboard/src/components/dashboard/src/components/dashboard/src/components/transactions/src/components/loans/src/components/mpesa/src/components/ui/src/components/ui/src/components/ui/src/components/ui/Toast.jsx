import { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

/** Lightweight toast used for M-Pesa / form feedback. */
export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 4200);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;

  const tones = {
    success: { icon: CheckCircle2, ring: 'ring-success/30', text: 'text-success' },
    error: { icon: AlertTriangle, ring: 'ring-danger/30', text: 'text-danger' },
    info: { icon: Info, ring: 'ring-brand/30', text: 'text-brand' },
  }[toast.tone || 'info'];
  const Icon = tones.icon;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[60] flex justify-center px-4 sm:top-5">
      <div
        className={`pointer-events-auto flex w-full max-w-sm animate-fade-up items-start gap-3 rounded-xl bg-white
                    px-4 py-3 shadow-lift ring-1 ${tones.ring}`}
      >
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${tones.text}`} />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold text-ink">{toast.title}</p>
          {toast.body && <p className="mt-0.5 text-[12px] leading-snug text-ink/60">{toast.body}</p>}
        </div>
        <button onClick={onClose} className="text-ink/30 hover:text-ink" aria-label="Dismiss">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
