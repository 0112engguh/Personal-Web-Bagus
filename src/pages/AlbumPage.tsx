import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { PhotoCard } from '@/components/photography/PhotoCard';
import { Lightbox } from '@/components/photography/Lightbox';
import { Reveal } from '@/components/ui/Reveal';
import { getAlbum } from '@/data/albums';

export function AlbumPage() {
  const { slug } = useParams();
  const album = slug ? getAlbum(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!album) {
    return (
      <Layout>
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
            Album not found
          </p>
          <h1 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-accent">
            This album doesn&rsquo;t exist
          </h1>
          <Link
            to="/photography"
            className="group mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface2 py-1.5 pl-3 pr-4 text-[12.5px] font-medium text-accent transition-colors hover:bg-surface"
          >
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back to Photography
          </Link>
        </div>
      </Layout>
    );
  }

  const photos = album.photos;

  return (
    <Layout>
      <Link
        to="/photography"
        className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1.5 pl-3 pr-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted shadow-card transition-colors hover:text-accent"
      >
        <ArrowLeft
          className="size-4 transition-transform group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
        Back to Photography
      </Link>

      <div className="mt-8 max-w-2xl">
        <Reveal>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
            Album — {album.year}
            {album.location ? ` · ${album.location}` : ''}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] text-accent sm:text-5xl">
            {album.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
            {album.description}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-dashed border-border pt-5 font-mono text-[10.5px] text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="text-accent">{photos.length}</span>{' '}
            {photos.length === 1 ? 'photo' : 'photos'}
          </span>
          <span aria-hidden="true">·</span>
          <span>Click a photo to view in full size</span>
        </div>
      </Reveal>

      <ul className="mt-7 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {photos.map((photo, index) => (
          <li key={photo.id} className="mb-5 break-inside-avoid">
            <Reveal delay={Math.min(index, 4) * 0.04}>
              <PhotoCard photo={photo} onClick={() => setLightboxIndex(index)} />
            </Reveal>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={photos}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={() =>
              setLightboxIndex((index) =>
                index === null ? index : Math.max(0, index - 1)
              )
            }
            onNext={() =>
              setLightboxIndex((index) =>
                index === null ? index : Math.min(photos.length - 1, index + 1)
              )
            }
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}
