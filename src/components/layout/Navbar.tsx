import { useEffect, useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Camera,
  FolderGit2,
  Github,
  type LucideIcon,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn, scrollToId } from '@/lib/utils';
import { EASE } from '@/lib/motion';

const navItems: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'work', label: 'Work', icon: FolderGit2 },
  { id: 'photos', label: 'Photography', icon: Camera },
  { id: 'github', label: 'GitHub', icon: Github },
];

const sectionIds = navItems.map((item) => item.id);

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

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    scrollToId(id);
  };

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="flex items-center gap-0.5 rounded-full border border-border/80 bg-surface/85 p-1.5 shadow-nav backdrop-blur-xl"
      >
        {navItems.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => goTo(event, item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
              className={cn(
                'relative inline-flex h-9 items-center gap-2 rounded-full px-2.5 text-[12.5px] font-medium transition-colors sm:px-3.5',
                isActive ? 'text-accent' : 'text-muted hover:text-accent'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-surface2"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.28, ease: EASE }
                  }
                />
              )}
              <Icon className="relative size-4" aria-hidden="true" />
              <span className="relative hidden sm:inline">{item.label}</span>
            </a>
          );
        })}
        <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
        <ThemeToggle />
      </nav>
    </header>
  );
}
