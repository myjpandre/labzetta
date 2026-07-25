'use client';

import { create } from 'zustand';
import { useEffect } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastKind = 'success' | 'error' | 'info';
interface ToastItem {
  id: string;
  message: string;
  kind: ToastKind;
}

interface ToastState {
  toasts: ToastItem[];
  push: (message: string, kind?: ToastKind) => void;
  dismiss: (id: string) => void;
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, kind = 'info') =>
    set((s) => ({ toasts: [...s.toasts, { id: `${Date.now()}-${Math.random()}`, message, kind }] })),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export function toast(message: string, kind: ToastKind = 'info') {
  useToastStore.getState().push(message, kind);
}

const icons: Record<ToastKind, JSX.Element> = {
  success: <CheckCircle2 size={18} className="text-secondary" />,
  error: <XCircle size={18} className="text-red-500" />,
  info: <Info size={18} className="text-accent" />,
};

export function ToastViewport() {
  const { toasts, dismiss } = useToastStore();

  useEffect(() => {
    const timers = toasts.map((t) => setTimeout(() => dismiss(t.id), 4000));
    return () => timers.forEach(clearTimeout);
  }, [toasts, dismiss]);

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm text-white shadow-soft-lg animate-slide-in'
          )}
        >
          {icons[t.kind]}
          <span>{t.message}</span>
          <button onClick={() => dismiss(t.id)} className="ml-2 text-white/60 hover:text-white">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
