import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { dark, toggle } = useTheme();
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="group relative grid size-11 place-items-center rounded-full text-muted transition-[background-color,color,box-shadow] duration-200 ease-out hover:bg-surface/60 hover:text-accent"
    >
      {dark ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[calc(100%+10px)] z-50 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-border bg-surface/95 px-2 py-1 font-mono text-[10.5px] font-medium text-subtle opacity-0 shadow-card backdrop-blur-sm transition-[opacity,transform] duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {dark ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}
