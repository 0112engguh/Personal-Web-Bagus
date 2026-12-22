import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import type { Photo } from '@/types';

interface LightboxProps {
  photos: Photo[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const photo = photos[currentIndex];
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const handlers = useRef({ onClose, onPrev, onNext });
  handlers.current = { onClose, onPrev, onNext };

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handlers.current.onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        handlers.current.onPrev();
        return;
      }
      if (event.key === 'ArrowRight') {
        handlers.current.onNext();
        return;
      }
      if (event.key === 'Tab') {
        const focusable =
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled])'
          );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  if (!photo) return null;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === photos.length - 1;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${photo.alt}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4 sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <p
          className="font-mono text-xs tabular-nums text-white/70"
          aria-live="polite"
        >
          {currentIndex + 1} / {photos.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        disabled={isFirst}
        aria-label="Previous photo"
        className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white/70 backdrop-blur transition-colors hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-20 sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        disabled={isLast}
        aria-label="Next photo"
        className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white/70 backdrop-blur transition-colors hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-20 sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <motion.figure
        key={photo.id}
        className="flex w-full max-w-5xl flex-col items-center gap-4"
        onClick={(event) => event.stopPropagation()}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-lg object-contain"
        />
        <figcaption className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-12 text-center">
          <span className="font-mono text-xs text-white/85">{photo.alt}</span>
          {photo.location && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-white/60">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {photo.location}
            </span>
          )}
          <span className="font-mono text-[11px] text-white/60">
            {photo.year}
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}
