import type { ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { scrollToId } from '@/lib/utils';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 flex min-h-dvh flex-col text-accent">
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          scrollToId('main');
        }}
      >
        Skip to content
      </a>
      <Navbar />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl flex-1 px-5 pb-10 pt-28 outline-none sm:px-8 sm:pt-32"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
