import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/sections/Hero';
import { Skills } from '@/components/sections/Skills';
import { Work } from '@/components/sections/Work';
import { PhotographyPreview } from '@/components/sections/PhotographyPreview';
import { GitHubActivity } from '@/components/sections/GitHubActivity';

export function HomePage() {
  return (
    <Layout>
      <Hero />
      <Skills />
      <Work />
      <PhotographyPreview />
      <GitHubActivity />
    </Layout>
  );
}
