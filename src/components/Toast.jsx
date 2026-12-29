import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isInfo = toast.type === 'info';

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 animate-toast-in sm:bottom-6">
      <div
        className={`flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md ${
          isInfo
            ? 'border-slate-700 bg-slate-900/95 text-white'
            : 'border-emerald-700/40 bg-slate-900/95 text-white'
        }`}
      >
        <div
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            isInfo ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-400'
          }`}
        >
          {isInfo ? <Info className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug">{toast.title}</p>
          {toast.message && (
            <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">{toast.message}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
