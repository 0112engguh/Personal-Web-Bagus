import { ArrowUp } from 'lucide-react';
import { personalInfo } from '@/data';
import { scrollToId } from '@/lib/utils';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-10 sm:px-8">
      <div className="flex flex-col gap-3 border-t border-dashed border-border pt-5 font-mono text-[10.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {personalInfo.name}
        </p>
        <p className="hidden sm:block">Built with React, TypeScript &amp; Tailwind CSS</p>
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            scrollToId('home');
          }}
          className="group inline-flex items-center gap-1.5 self-start py-0.5 transition-colors hover:text-accent sm:self-auto"
        >
          Back to top
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}
