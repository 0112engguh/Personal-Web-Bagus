import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/sections/Hero';
import { Skills } from '@/components/sections/Skills';
import { Work } from '@/components/sections/Work';
import { GitHubActivity } from '@/components/sections/GitHubActivity';
import { PixelAudioPlayer } from '@/components/ui/PixelAudioPlayer';
import { tracks } from '@/data/tracks';
import { scrollToId } from '@/lib/utils';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => scrollToId(hash.slice(1)));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <Layout>
      <Hero />
      <PixelAudioPlayer tracks={tracks} className="mt-8" />
      <Work />
      <Skills />
      <GitHubActivity />
    </Layout>
  );
}
