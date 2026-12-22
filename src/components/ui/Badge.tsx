import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'amber';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-1 font-mono text-[10.5px] leading-none',
        tone === 'amber'
          ? 'bg-amber-100/80 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300'
          : 'border border-border bg-surface2/60 text-muted',
        className
      )}
    >
      {children}
    </span>
  );
}
