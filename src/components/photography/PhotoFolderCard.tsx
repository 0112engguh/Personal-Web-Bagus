import { Link } from 'react-router-dom';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { Camera } from 'lucide-react';
import type { Album } from '@/types';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface PhotoFolderCardProps {
  album: Album;
  className?: string;
}

const folderVariants: Variants = {
  rest: { y: 0 },
  hover: { y: -4 },
};

const coverVariants: Variants = {
  rest: { y: 0, scale: 1, rotate: 0 },
  hover: { y: -16, scale: 1.03, rotate: -1 },
};

const folderTabCurve =
  'radial-gradient(circle at 100% 0%, transparent 21px, rgb(var(--color-surface-2)) 21.5px)';

export function PhotoFolderCard({ album, className }: PhotoFolderCardProps) {
  const reduceMotion = useReducedMotion();
  const cover = album.photos[0];
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: EASE };

  return (
    <Link
      to={`/photography/${album.slug}`}
      aria-label={`Open album ${album.title} (${album.photos.length} photos)`}
      className={cn('group block rounded-[26px]', className)}
    >
      <motion.div
        initial="rest"
        animate="rest"
        whileHover={reduceMotion ? undefined : 'hover'}
        whileFocus={reduceMotion ? undefined : 'hover'}
        variants={folderVariants}
        transition={transition}
        className="relative aspect-[4/3] w-full select-none"
      >
        {/* Folder back + tab with concave notch */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[12%] rounded-[22px] border border-border bg-surface2 shadow-card"
        >
          <span className="absolute -top-[21px] left-0 h-[22px] w-[34%] rounded-t-[14px] bg-surface2" />
          <span
            className="absolute -top-[21px] left-[34%] h-[22px] w-[22px]"
            style={{ background: folderTabCurve }}
          />
        </div>

        {/* Backing sheet for depth */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[10%] bottom-[28%] top-[19%] rounded-[14px] border border-border/80 bg-surface"
        />

        {/* Album cover peeking out from behind the front panel */}
        {cover && (
          <motion.div
            aria-hidden="true"
            variants={coverVariants}
            transition={transition}
            className="absolute inset-x-[6.5%] bottom-[26%] top-[14%] overflow-hidden rounded-[14px] border border-border bg-surface shadow-[0_14px_28px_-18px_rgb(0_0_0/0.55)]"
          >
            <img
              src={cover.thumb}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}

        {/* Folder front */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[54%] rounded-[22px] border border-border bg-surface shadow-card transition-shadow duration-300 group-hover:shadow-lift"
        />

        {/* Front content: album name, count, camera icon */}
        <div className="absolute inset-x-0 bottom-0 h-[54%]">
          <div className="flex h-full items-end justify-between gap-3 p-4 sm:p-5">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Album · {album.year}
              </p>
              <h3 className="mt-1 truncate text-[15px] font-medium tracking-[-0.01em] text-accent sm:text-base">
                {album.title}
              </h3>
              <p className="mt-1 font-mono text-[10.5px] text-muted">
                {album.photos.length}{' '}
                {album.photos.length === 1 ? 'photo' : 'photos'}
              </p>
            </div>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface2 text-muted transition-colors duration-300 group-hover:text-accent">
              <Camera className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
