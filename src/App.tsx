import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HomePage } from '@/pages/HomePage';
import { PhotographyPage } from '@/pages/PhotographyPage';
import { AlbumPage } from '@/pages/AlbumPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { getAlbum } from '@/data/albums';
import { AsciiBackground } from '@/components/ui/AsciiBackground';

const pageTitles: Record<string, string> = {
  '/photography': 'Photography — Bagus Wicaksana',
  '/projects': 'Projects — Bagus Wicaksana',
};

export default function App() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const albumSlug = location.pathname.match(/^\/photography\/([^/]+)$/)?.[1];
    const album = albumSlug ? getAlbum(decodeURIComponent(albumSlug)) : undefined;
    document.title =
      (album ? `${album.title} — Bagus Wicaksana` : pageTitles[location.pathname]) ??
      'Bagus Wicaksana — Frontend Developer & Photographer';
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <AsciiBackground />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/photography" element={<PhotographyPage />} />
            <Route path="/photography/:slug" element={<AlbumPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
