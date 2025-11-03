/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { createPortal } from 'react-dom';

type Toast = {
  id: string;
  message: string;
  variant?: 'default' | 'success' | 'error';
  actionLabel?: string;
  onAction?: () => void;
  duration?: number; // ms
};

type Ctx = {
  show: (t: Omit<Toast, 'id'>) => void;
};

const ToastCtx = createContext<Ctx | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((t: Omit<Toast, 'id'>) => {
    const id = crypto.randomUUID();
    const toast: Toast = { id, duration: 3500, variant: 'default', ...t };
    setToasts(prev => [...prev, toast]);
    if (toast.duration! > 0) {
      setTimeout(() => setToasts(prev => prev.filter(x => x.id !== id)), toast.duration);
    }
  }, []);

  const remove = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastCtx.Provider value={value}>
      {children}
      {createPortal(
        <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
          {toasts.map(t => (
            <div
              key={t.id}
              role="status"
              className={[
                'min-w-[260px] max-w-[360px] rounded-xl px-4 py-3 shadow-lg border',
                'bg-white text-slate-900 border-slate-200',
                'dark:bg-slate-900 dark:text-slate-100 dark:border-slate-800',
                t.variant === 'success' ? 'border-emerald-300/40' : '',
                t.variant === 'error' ? 'border-rose-300/40' : '',
              ].join(' ')}
            >
              <div className="flex items-center gap-3">
                <div className="text-sm flex-1">{t.message}</div>
                {t.actionLabel && t.onAction && (
                  <button
                    className="text-sm font-semibold text-brand-700 hover:underline"
                    onClick={() => { remove(t.id); t.onAction?.(); }}
                  >
                    {t.actionLabel}
                  </button>
                )}
                <button
                  aria-label="Close"
                  className="opacity-60 hover:opacity-100"
                  onClick={() => remove(t.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>,
        document.body
      )}
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const v = useContext(ToastCtx);
  if (!v) throw new Error('useToast must be used within ToastProvider');
  return v;
}
