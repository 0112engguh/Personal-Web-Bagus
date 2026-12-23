import { Layout } from '@/components/layout/Layout';
import { PhotoFolderCard } from '@/components/photography/PhotoFolderCard';
import { Reveal } from '@/components/ui/Reveal';
import { albums } from '@/data/albums';

const photoCount = albums.reduce((sum, album) => sum + album.photos.length, 0);

export function PhotographyPage() {
  return (
    <Layout>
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
            A small collection of portraits and street photographs, grouped into
            albums. Shot on various cameras, edited in Adobe Lightroom.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-dashed border-border pt-5 font-mono text-[10.5px] text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="text-accent">{albums.length}</span> albums
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-2">
            <span className="text-accent">{photoCount}</span> photos
          </span>
          <span className="ml-auto hidden sm:inline">
            Tap a folder to open the album
          </span>
        </div>
      </Reveal>

      <ul className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {albums.map((album, index) => (
          <li key={album.slug} className="min-w-0">
            <Reveal delay={index * 0.06} className="h-full">
              <PhotoFolderCard album={album} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
