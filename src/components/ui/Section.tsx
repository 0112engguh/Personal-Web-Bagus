import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, meta, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('mt-24 scroll-mt-20 sm:mt-28', className)}>
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
          <h2 className="whitespace-nowrap font-mono text-lg font-semibold uppercase text-muted sm:text-xl">
            {title}
          </h2>
          {meta && (
            <span className="ml-auto shrink-0 font-mono text-[10.5px] text-muted">
              {meta}
            </span>
          )}
        </div>
      </Reveal>
      <div className="mt-6">{children}</div>
    </section>
  );
}
