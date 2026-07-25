import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'default' | 'success' | 'warning' | 'info' | 'muted';

const toneClasses: Record<Tone, string> = {
  default: 'bg-primary/5 text-primary',
  success: 'bg-secondary/10 text-secondary',
  warning: 'bg-amber-100 text-amber-700',
  info: 'bg-accent/10 text-sky-600',
  muted: 'bg-slate-100 text-slate-500',
};

export function Badge({
  className,
  tone = 'default',
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        toneClasses[tone],
        className
      )}
      {...props}
    />
  );
}
