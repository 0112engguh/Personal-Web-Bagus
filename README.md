# Bagus Wicaksana — Portfolio

Static personal portfolio built with React 18, TypeScript, Vite, Tailwind CSS, and Motion. No backend, database, authentication, or runtime API calls.

## Development

```bash
npm install
npm run dev          # start Vite dev server
npm run build        # sync GitHub activity, then build to dist/
npm run preview      # preview the production build
npm run sync:github  # refresh the GitHub contribution snapshot manually
```

## Content

All content is local and typed:

- `src/data/index.ts` — personal info, projects, experience, education, skills, certifications, social links.
- `src/data/photos.ts` — photography collection, categories, featured selection.
- `src/data/github-activity.ts` — generated contribution snapshot, refreshed by `scripts/sync-github-activity.mjs` before each build.
- `public/` — images, project previews, CV, certificate PDF.

Image paths in data are relative (no leading slash) so the build works from any subpath, including GitHub Pages.

## Structure

```
src/
  App.tsx                    hash-based routing + page transition
  main.tsx                   entry, HashRouter, core-js polyfills
  components/
    layout/                  Navbar, Footer, Layout
    sections/                Hero, Skills, Work, ProjectCard, Experience,
                             PhotographyPreview, GitHubActivity
    photography/             PhotoCard, Lightbox
    ui/                      Reveal, Section, Badge, ThemeToggle, icons
  data/                      local portfolio content
  hooks/                     useTheme
  lib/                       utils, motion easing, polyfills
  pages/                     HomePage, GalleryPage, ProjectsPage
  types/                     shared TypeScript interfaces
```

## Stack

- React 18 + TypeScript + Vite 5
- Tailwind CSS 3.4
- Motion (`motion/react`) for entrance, scroll reveal, stagger, hover/tap, and page transitions; respects `prefers-reduced-motion`
- `@icons-pack/react-simple-icons` + `react-icons` for technology and social logos
- `lucide-react` for interface icons
- `core-js` modular polyfills
- `react-router-dom` with `HashRouter` so deep links such as `#/photography` and `#/projects` work on any static host

## Deployment

`npm run build` outputs a fully static site in `dist/`. Upload it to Vercel, Netlify, GitHub Pages, or any static host. No environment variables are required.

The GitHub contribution snapshot is fetched at build time from the public contribution API. If the fetch fails, the last committed snapshot is reused and the build continues, so deployment never depends on the API being available.

## Editing

- Update content in `src/data/`; add photos to `public/photos/` and project previews to `public/projects/`.
- Light and dark themes are driven by CSS variables in `src/index.css` and the persisted toggle in `src/hooks/useTheme.ts`.
