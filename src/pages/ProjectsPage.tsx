import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects, socialLinks } from '@/data';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Reveal } from '@/components/ui/Reveal';

export function ProjectsPage() {
  const github = socialLinks.find((link) => link.icon === 'github');

  return (
    <div className="relative z-10 min-h-dvh text-accent">
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <div className="flex items-center gap-0.5 rounded-full border border-border/80 bg-surface/85 p-1.5 shadow-nav backdrop-blur-xl">
          <Link
            to="/"
            className="group inline-flex h-9 items-center gap-2 rounded-full px-3 text-[12.5px] font-medium text-muted transition-colors hover:bg-surface2 hover:text-accent sm:px-3.5"
          >
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back home
          </Link>
          <span className="mx-0.5 h-5 w-px bg-border" aria-hidden="true" />
          <span className="hidden px-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted sm:inline">
            Projects
          </span>
          <span className="mx-0.5 hidden h-5 w-px bg-border sm:block" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
              Portfolio — {projects.length} projects
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] text-accent sm:text-5xl">
              Projects
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              Web applications I have built — from public complaint reporting
              and job tracking to goods procurement management.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {github && (
            <Reveal delay={0.1} className="h-full">
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-[190px] flex-col justify-center gap-2 rounded-2xl border border-dashed border-border bg-surface/60 p-5 transition-colors hover:border-highlight/50 hover:bg-surface"
              >
                <span className="flex items-center gap-1.5 text-sm font-medium text-accent">
                  More projects on GitHub
                  <ArrowUpRight
                    className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {github.handle}
                </span>
              </a>
            </Reveal>
          )}
        </div>

        <p className="mt-12 border-t border-dashed border-border pt-5 text-center font-mono text-[10.5px] text-muted">
          Projects by Bagus Wicaksana · Built with React, TypeScript &amp; Tailwind CSS
        </p>
      </main>
    </div>
  );
}
