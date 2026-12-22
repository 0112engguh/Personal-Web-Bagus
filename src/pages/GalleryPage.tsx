import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { photoCategories, photos } from '@/data/photos';
import { PhotoCard } from '@/components/photography/PhotoCard';
import { Lightbox } from '@/components/photography/Lightbox';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Reveal } from '@/components/ui/Reveal';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

type Category = (typeof photoCategories)[number]['id'];

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const photoVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: photos.length };
    for (const photo of photos) {
      result[photo.category] = (result[photo.category] ?? 0) + 1;
    }
    return result;
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? photos
        : photos.filter((photo) => photo.category === activeCategory),
    [activeCategory]
  );

  const selectCategory = (category: Category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div className="relative z-10 min-h-dvh text-accent">
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <div className="flex items-center gap-0.5 rounded-full border border-border/80 bg-surface/85 p-1.5 shadow-nav backdrop-blur-xl">
          <Link
            to="/"
            className="group inline-flex h-9 items-center gap-2 rounded-full px-3 text-[12.5px] font-medium text-muted transition-colors hover:bg-surface2 hover:text-accent sm:px-3.5"
          >
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back home
          </Link>
          <span className="mx-0.5 h-5 w-px bg-border" aria-hidden="true" />
          <span className="hidden px-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted sm:inline">
            Photography
          </span>
          <span className="mx-0.5 hidden h-5 w-px bg-border sm:block" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
              Portfolio — 2024–2025
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] text-accent sm:text-5xl">
              Photography
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              A small collection of portraits and street photographs. Shot on
              various cameras, edited in Adobe Lightroom.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-dashed border-border pt-5">
            <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-surface p-1 shadow-card sm:rounded-full">
              {photoCategories.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${category.label} (${counts[category.id] ?? 0})`}
                    onClick={() => selectCategory(category.id)}
                    className={cn(
                      'inline-flex h-9 items-center gap-2 rounded-full px-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors sm:px-3.5 sm:tracking-[0.1em]',
                      active
                        ? 'bg-accent text-bg'
                        : 'text-muted hover:text-accent'
                    )}
                  >
                    {category.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'text-[10px] tabular-nums',
                        active ? 'text-bg/70' : 'text-muted'
                      )}
                    >
                      {counts[category.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="ml-auto hidden font-mono text-[10.5px] text-muted sm:inline">
              {filtered.length} frames
            </span>
          </div>
        </Reveal>

        <motion.div
          key={activeCategory}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
          variants={gridVariants}
          className="mt-7 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {filtered.map((photo, index) => (
            <motion.div
              key={photo.id}
              variants={reduceMotion ? undefined : photoVariants}
              className="mb-5 break-inside-avoid"
            >
              <PhotoCard
                photo={photo}
                onClick={() => setLightboxIndex(index)}
              />
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-12 border-t border-dashed border-border pt-5 text-center font-mono text-[10.5px] text-muted">
          Photography by Bagus Wicaksana · Edited in Adobe Lightroom
        </p>
      </main>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={filtered}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={() =>
              setLightboxIndex((index) =>
                index === null ? index : Math.max(0, index - 1)
              )
            }
            onNext={() =>
              setLightboxIndex((index) =>
                index === null
                  ? index
                  : Math.min(filtered.length - 1, index + 1)
              )
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
}
