import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  Camera,
  Github,
  Home as HomeIcon,
  type LucideIcon,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn, scrollToId } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const navItems: { id: string; label: string; icon: LucideIcon; to?: string }[] =
  [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'photos', label: 'Photography', icon: Camera, to: '/photography' },
    { id: 'github', label: 'GitHub', icon: Github },
  ];

const sectionIds = navItems.filter((item) => !item.to).map((item) => item.id);

const itemBase =
  'group relative grid size-11 place-items-center rounded-full transition-[background-color,color,box-shadow] duration-200 ease-out';

const tooltipClass =
  'pointer-events-none absolute left-1/2 top-[calc(100%+10px)] z-50 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-border bg-surface/95 px-2 py-1 font-mono text-[10.5px] font-medium text-subtle opacity-0 shadow-card backdrop-blur-sm transition-[opacity,transform] duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100';

function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = 'github';
      }
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const reduceMotion = useReducedMotion();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    scrollToId(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-6">
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative rounded-full border border-border/70 bg-surface/60 p-1 shadow-nav backdrop-blur-xl"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/35 via-white/[0.04] to-white/10 dark:from-white/[0.07] dark:via-transparent dark:to-white/[0.03]"
        />
        <ul className="relative flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = item.to
              ? pathname === item.to || pathname.startsWith(`${item.to}/`)
              : isHome && active === item.id;
            const Icon = item.icon;
            const className = cn(
              itemBase,
              isActive
                ? 'text-accent'
                : 'text-muted hover:bg-surface/60 hover:text-accent'
            );
            const content = (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-surface shadow-card ring-1 ring-border"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: EASE }
                    }
                  />
                )}
                <Icon className="relative size-5" aria-hidden="true" />
                <span aria-hidden="true" className={tooltipClass}>
                  {item.label}
                </span>
              </>
            );
            return (
              <li key={item.id} className="relative">
                {item.to ? (
                  <Link
                    to={item.to}
                    aria-label={item.label}
                    aria-current={isActive ? 'page' : undefined}
                    className={className}
                  >
                    {content}
                  </Link>
                ) : isHome ? (
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => goTo(event, item.id)}
                    aria-label={item.label}
                    aria-current={isActive ? 'location' : undefined}
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    to={`/#${item.id}`}
                    aria-label={item.label}
                    className={className}
                  >
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
          <li aria-hidden="true" className="mx-1 h-5 w-px bg-border" />
          <li className="relative">
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
