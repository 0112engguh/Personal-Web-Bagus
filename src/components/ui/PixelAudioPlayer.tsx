import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Track } from '@/types';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

const WAVEFORM_BARS = 48;
const WAVEFORM_ROWS = 9;
const SEEK_STEP_SECONDS = 5;

const waveformCache = new Map<string, number[]>();

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function generateFallbackWaveform(seedText: string, bars: number): number[] {
  let seed = 0;
  for (let i = 0; i < seedText.length; i++) {
    seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
  }

  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };

  return Array.from({ length: bars }, (_, index) => {
    const position = index / (bars - 1);
    const introOutro = Math.sin(position * Math.PI);
    const phrase =
      0.55 +
      0.35 * Math.sin(position * Math.PI * 5 + (seed % 7)) +
      0.1 * Math.cos(position * Math.PI * 13);
    const grain = 0.55 + next() * 0.45;
    const raw = introOutro * 0.35 + phrase * 0.45 + grain * 0.25;
    return Math.min(1, Math.max(0.18, raw));
  });
}

async function decodeWaveform(
  url: string,
  bars: number,
  signal: AbortSignal
): Promise<number[] | null> {
  if (waveformCache.has(url)) return waveformCache.get(url)!;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  const response = await fetch(url, { signal });
  if (!response.ok) return null;
  const arrayBuffer = await response.arrayBuffer();
  if (signal.aborted) return null;

  const ctx = new AudioCtx();
  try {
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
    const channelData = audioBuffer.getChannelData(0);
    const samplesPerBar = Math.max(1, Math.floor(channelData.length / bars));
    const peaks: number[] = [];

    for (let i = 0; i < bars; i++) {
      const start = i * samplesPerBar;
      const end = Math.min(channelData.length, start + samplesPerBar);
      let sumSquares = 0;
      const step = Math.max(1, Math.floor((end - start) / 256));
      let count = 0;
      for (let j = start; j < end; j += step) {
        const sample = channelData[j];
        sumSquares += sample * sample;
        count++;
      }
      const rms = count > 0 ? Math.sqrt(sumSquares / count) : 0;
      peaks.push(rms);
    }

    const maxPeak = Math.max(...peaks, 0.001);
    const normalized = peaks.map((value) =>
      Math.min(1, Math.max(0.16, Math.pow(value / maxPeak, 0.85)))
    );

    waveformCache.set(url, normalized);
    return normalized;
  } finally {
    ctx.close().catch(() => {});
  }
}

interface PixelAudioPlayerProps {
  tracks: Track[];
  className?: string;
}

export function PixelAudioPlayer({ tracks, className }: PixelAudioPlayerProps) {
  const reduceMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldPlayRef = useRef(false);
  const hasInteractedRef = useRef(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(tracks[0]?.duration ?? 0);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [coverFailed, setCoverFailed] = useState<Record<string, boolean>>({});
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [waveform, setWaveform] = useState<number[]>(() =>
    tracks[0]
      ? waveformCache.get(tracks[0].audioUrl) ??
        generateFallbackWaveform(tracks[0].id, WAVEFORM_BARS)
      : []
  );

  const currentTrack = tracks[currentIndex] ?? null;

  useEffect(() => {
    if (!currentTrack) return;
    const cached = waveformCache.get(currentTrack.audioUrl);
    setWaveform(
      cached ?? generateFallbackWaveform(currentTrack.id, WAVEFORM_BARS)
    );
    setCurrentTime(0);
    setDuration(currentTrack.duration);
    setError(null);
  }, [currentTrack]);

  // Decode actual audio data lazily once the user interacts, cached per track URL.
  const ensureWaveformDecoded = useCallback(async (track: Track) => {
    if (waveformCache.has(track.audioUrl)) {
      setWaveform(waveformCache.get(track.audioUrl)!);
      return;
    }

    const controller = new AbortController();
    try {
      const peaks = await decodeWaveform(
        track.audioUrl,
        WAVEFORM_BARS,
        controller.signal
      );
      if (peaks && !controller.signal.aborted) {
        setWaveform(peaks);
      }
    } catch {
      // Keep the deterministic fallback waveform if decoding fails.
    }
  }, []);

  useEffect(() => {
    if (!currentTrack || !hasInteractedRef.current) return;
    void ensureWaveformDecoded(currentTrack);
  }, [currentTrack, ensureWaveformDecoded]);

  // Sync single HTMLAudioElement instance with the selected track.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    audio.src = currentTrack.audioUrl;
    audio.load();

    if (shouldPlayRef.current) {
      setIsLoading(true);
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setError(null);
        })
        .catch(() => {
          setIsPlaying(false);
          setError('Unable to start playback. Click play to retry.');
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsPlaying(false);
      setIsLoading(false);
    }
  }, [currentTrack]);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    hasInteractedRef.current = true;
    void ensureWaveformDecoded(currentTrack);

    if (isPlaying) {
      shouldPlayRef.current = false;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    shouldPlayRef.current = true;
    setError(null);
    setIsLoading(true);

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        shouldPlayRef.current = false;
        setIsPlaying(false);
        setError('Could not load audio file. Click play to try again.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [currentTrack, ensureWaveformDecoded, isPlaying]);

  const selectTrack = useCallback(
    (index: number, autoPlay: boolean) => {
      if (tracks.length === 0) return;
      const wrapped = (index + tracks.length) % tracks.length;
      hasInteractedRef.current = true;
      shouldPlayRef.current = autoPlay;
      setCurrentIndex(wrapped);
    },
    [tracks.length]
  );

  const handlePrev = useCallback(() => {
    selectTrack(currentIndex - 1, isPlaying);
  }, [currentIndex, isPlaying, selectTrack]);

  const handleNext = useCallback(() => {
    selectTrack(currentIndex + 1, isPlaying);
  }, [currentIndex, isPlaying, selectTrack]);

  const handleSeek = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const audio = audioRef.current;
      if (!audio || !duration) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.min(
        1,
        Math.max(0, (event.clientX - rect.left) / rect.width)
      );
      const nextTime = ratio * duration;
      audio.currentTime = nextTime;
      setCurrentTime(nextTime);
    },
    [duration]
  );

  const handleWaveformKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const audio = audioRef.current;
      if (!audio || !duration) return;

      let nextTime: number | null = null;
      if (event.key === 'ArrowRight') {
        nextTime = Math.min(duration, currentTime + SEEK_STEP_SECONDS);
      } else if (event.key === 'ArrowLeft') {
        nextTime = Math.max(0, currentTime - SEEK_STEP_SECONDS);
      } else if (event.key === 'Home') {
        nextTime = 0;
      } else if (event.key === 'End') {
        nextTime = duration;
      }

      if (nextTime !== null) {
        event.preventDefault();
        audio.currentTime = nextTime;
        setCurrentTime(nextTime);
      }
    },
    [currentTime, duration]
  );

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const playedBars = Math.round(progressRatio * WAVEFORM_BARS);

  const pixelColumns = useMemo(() => {
    return waveform.map((amplitude) => {
      const activeRows = Math.max(
        1,
        Math.min(WAVEFORM_ROWS, Math.round(amplitude * WAVEFORM_ROWS))
      );
      const padTop = Math.floor((WAVEFORM_ROWS - activeRows) / 2);
      return { activeRows, padTop };
    });
  }, [waveform]);

  if (!currentTrack) {
    return (
      <div
        className={cn(
          'rounded-2xl border border-border bg-surface p-4 font-mono text-xs text-muted shadow-card',
          className
        )}
      >
        No tracks found in playlist.
      </div>
    );
  }

  const showCoverFallback =
    !currentTrack.coverUrl || coverFailed[currentTrack.id];

  return (
    <section
      aria-label="Audio player"
      className={cn(
        'w-full rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5',
        className
      )}
    >
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          const mediaDuration = event.currentTarget.duration;
          if (Number.isFinite(mediaDuration) && mediaDuration > 0) {
            setDuration(mediaDuration);
          }
          setIsLoading(false);
        }}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onEnded={() => {
          selectTrack(currentIndex + 1, true);
        }}
        onError={() => {
          setIsPlaying(false);
          setIsLoading(false);
          shouldPlayRef.current = false;
          setError('Audio unavailable. Check file or select another track.');
        }}
      />

      {/* Top row: cover + track metadata + track counter */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="size-12 shrink-0 overflow-hidden rounded-lg border border-border bg-surface2 sm:size-14">
            {showCoverFallback ? (
              <div
                aria-hidden="true"
                className="flex size-full items-center justify-center font-mono text-[10px] uppercase text-muted"
              >
                {currentTrack.title.slice(0, 2)}
              </div>
            ) : (
              <img
                src={currentTrack.coverUrl}
                width={56}
                height={56}
                alt={`Cover art for ${currentTrack.title} by ${currentTrack.artist}`}
                onError={() =>
                  setCoverFailed((prev) => ({
                    ...prev,
                    [currentTrack.id]: true,
                  }))
                }
                className="aspect-square size-full object-cover"
              />
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate font-mono text-sm font-semibold text-accent sm:text-[15px]">
              {currentTrack.title}
            </p>
            <p className="truncate font-mono text-xs text-muted">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        <span
          aria-label={`Track ${currentIndex + 1} of ${tracks.length}`}
          className="shrink-0 font-mono text-[11px] tabular-nums text-muted"
        >
          {String(currentIndex + 1).padStart(2, '0')}/
          {String(tracks.length).padStart(2, '0')}
        </span>
      </div>

      {/* Pixelated waveform seekbar */}
      <div className="mt-4">
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Seek waveform for ${currentTrack.title}`}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
          onClick={handleSeek}
          onKeyDown={handleWaveformKeyDown}
          onMouseLeave={() => setHoverIndex(null)}
          className="group flex h-[54px] w-full cursor-pointer items-center gap-[2px] rounded-md px-0.5 sm:gap-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        >
          {pixelColumns.map((col, colIndex) => {
            const isPlayed = colIndex < playedBars;
            const isHovered =
              hoverIndex !== null && colIndex <= hoverIndex && !isPlayed;

            return (
              <div
                key={colIndex}
                onMouseEnter={() => setHoverIndex(colIndex)}
                className="flex h-full flex-1 flex-col justify-center gap-[2px]"
              >
                {Array.from({ length: WAVEFORM_ROWS }, (_, rowIndex) => {
                  const isFilled =
                    rowIndex >= col.padTop &&
                    rowIndex < col.padTop + col.activeRows;

                  return (
                    <span
                      key={rowIndex}
                      aria-hidden="true"
                      className={cn(
                        'block h-[3px] w-full rounded-[1px] transition-colors duration-100 sm:h-[4px]',
                        !isFilled && 'bg-transparent',
                        isFilled && isPlayed && 'bg-arsenal',
                        isFilled && isHovered && 'bg-arsenal/50',
                        isFilled &&
                          !isPlayed &&
                          !isHovered &&
                          'bg-muted/30 dark:bg-muted/25'
                      )}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Time & status row */}
        <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-muted">
          <span>{formatTime(currentTime)}</span>
          <span className="truncate text-[10.5px]">
            {error ? (
              <span className="text-arsenal">{error}</span>
            ) : isLoading ? (
              'loading...'
            ) : isPlaying ? (
              'playing'
            ) : (
              'paused'
            )}
          </span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Terminal controls */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-border pt-3">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous track"
            className="min-h-[38px] cursor-pointer rounded-md px-2 font-mono text-xs text-muted transition-colors hover:bg-surface2 hover:text-accent active:scale-[0.97] sm:min-h-[32px]"
          >
            [prev]
          </button>
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause track' : 'Play track'}
            aria-pressed={isPlaying}
            className={cn(
              'min-h-[38px] cursor-pointer rounded-md px-2 font-mono text-xs font-medium transition-colors hover:bg-surface2 active:scale-[0.97] sm:min-h-[32px]',
              isPlaying ? 'text-arsenal' : 'text-accent'
            )}
          >
            {isPlaying ? '[pause]' : '[play]'}
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next track"
            className="min-h-[38px] cursor-pointer rounded-md px-2 font-mono text-xs text-muted transition-colors hover:bg-surface2 hover:text-accent active:scale-[0.97] sm:min-h-[32px]"
          >
            [next]
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaylistOpen((open) => !open)}
          aria-expanded={isPlaylistOpen}
          aria-controls="pixel-audio-playlist"
          aria-label={isPlaylistOpen ? 'Hide playlist' : 'Show playlist'}
          className={cn(
            'min-h-[38px] cursor-pointer rounded-md px-2 font-mono text-xs transition-colors hover:bg-surface2 hover:text-accent active:scale-[0.97] sm:min-h-[32px]',
            isPlaylistOpen ? 'text-accent' : 'text-muted'
          )}
        >
          [playlist]
        </button>
      </div>

      {/* Collapsible playlist */}
      <AnimatePresence initial={false}>
        {isPlaylistOpen && (
          <motion.div
            id="pixel-audio-playlist"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="overflow-hidden"
          >
            <ul
              role="list"
              className="mt-2.5 space-y-0.5 border-t border-border pt-2.5"
            >
              {tracks.map((track, index) => {
                const isActive = index === currentIndex;
                return (
                  <li key={track.id}>
                    <button
                      type="button"
                      onClick={() => selectTrack(index, true)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left font-mono text-xs transition-colors sm:min-h-[36px]',
                        isActive
                          ? 'bg-surface2 text-accent'
                          : 'text-muted hover:bg-surface2/60 hover:text-accent'
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={cn(
                            'w-5 shrink-0 text-[11px] tabular-nums',
                            isActive ? 'font-semibold text-arsenal' : 'text-muted'
                          )}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0 truncate">
                          <span
                            className={cn(
                              isActive && 'font-medium text-accent'
                            )}
                          >
                            {track.title}
                          </span>
                          <span className="text-muted"> / {track.artist}</span>
                        </span>
                      </span>
                      <span className="shrink-0 text-[11px] tabular-nums text-muted">
                        {formatTime(track.duration)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
