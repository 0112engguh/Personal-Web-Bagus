import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import type { Photo } from '@/types';
import { cn } from '@/lib/utils';

interface PhotoCardProps {
  photo: Photo;
  onClick: () => void;
  aspect?: string;
}

export function PhotoCard({ photo, onClick, aspect }: PhotoCardProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className="group min-w-0">
      <button
        type="button"
        onClick={onClick}
        aria-label={`Open photo: ${photo.alt}`}
        className="relative block w-full overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-card transition-shadow duration-300 hover:shadow-lift"
      >
        <div
          className={cn(
            'relative w-full overflow-hidden bg-surface2',
            aspect ? aspect : 'h-auto'
          )}
        >
          {!loaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-surface2"
            />
          )}
          <img
            src={photo.thumb}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={cn(
              'w-full transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.03]',
              aspect ? 'h-full object-cover' : 'h-auto',
              loaded ? 'opacity-100' : 'opacity-0'
            )}
          />
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100"
        >
          <ZoomIn className="size-3" />
          View
        </span>
      </button>

      <figcaption className="mt-2 flex min-w-0 items-baseline justify-between gap-3 px-0.5">
        <span className="min-w-0 truncate text-[11px] text-muted">
          {photo.alt}
        </span>
        <span className="shrink-0 font-mono text-[10.5px] text-muted">
          {photo.year}
        </span>
      </figcaption>
    </figure>
  );
}
