import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/ui/Reveal';
import { EASE } from '@/lib/motion';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Reveal className="h-full">
      <motion.article
        whileHover={reduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-shadow hover:shadow-lift"
      >
        <div className="relative overflow-hidden border-b border-border bg-surface2">
          <img
            src={project.imageUrl}
            alt={`${project.title} interface preview`}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-accent sm:text-base">
              {project.title}
            </h3>
            <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-muted">
              {project.year}
            </span>
          </div>

          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <Badge tone="amber">{project.category}</Badge>
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-auto pt-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-dashed border-border pt-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent"
                  >
                    <Github className="size-3.5" aria-hidden="true" />
                    GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live site`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    Live site
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.article>
    </Reveal>
  );
}
