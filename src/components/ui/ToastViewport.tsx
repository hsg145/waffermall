import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useMallStore } from '../../hooks/useMallStore';

export const ToastViewport: React.FC = () => {
  const { toasts, dismissToast } = useMallStore();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => {
        const icon =
          toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          ) : toast.type === 'info' ? (
            <Info className="w-5 h-5 text-[#D6A52B] shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-[#087A49] shrink-0" />
          );

        return (
          <div
            key={toast.id}
            role="status"
            className="flex items-center justify-between gap-3 rounded-xl bg-white border border-[#063B2C]/15 shadow-lg px-4 py-3 text-sm font-medium text-[#18251E]"
          >
            <div className="flex items-center gap-2.5">
              {icon}
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="إغلاق الإشعار"
              className="text-[#18251E]/50 hover:text-[#18251E] p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
