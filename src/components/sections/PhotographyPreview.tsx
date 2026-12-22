import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { featuredPhotos, photos } from '@/data/photos';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { PhotoCard } from '@/components/photography/PhotoCard';
import { Lightbox } from '@/components/photography/Lightbox';

const previewPhotos = featuredPhotos.slice(0, 3);

export function PhotographyPreview() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lead, ...pair] = previewPhotos;

  return (
    <Section
      id="photos"
      title="Photography"
      meta={`${photos.length} frames · 2024–2025`}
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-medium tracking-tight text-accent">
              Selected frames
            </h3>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
              Street corners and quiet portraits, shot outside of code.
            </p>
          </div>
          <Link
            to="/photography"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-accent shadow-card transition-shadow hover:shadow-lift"
          >
            View all frames
            <span className="flex size-8 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {lead && (
          <Reveal className="min-w-0 sm:col-span-2">
            <PhotoCard
              photo={lead}
              onClick={() => setLightboxIndex(0)}
              aspect="aspect-[16/10] sm:aspect-[21/9]"
            />
          </Reveal>
        )}
        {pair.map((photo, index) => (
          <Reveal
            key={photo.id}
            delay={(index + 1) * 0.06}
            className="min-w-0"
          >
            <PhotoCard
              photo={photo}
              onClick={() => setLightboxIndex(index + 1)}
              aspect="aspect-[4/5]"
            />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={previewPhotos}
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
                  : Math.min(previewPhotos.length - 1, index + 1)
              )
            }
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
