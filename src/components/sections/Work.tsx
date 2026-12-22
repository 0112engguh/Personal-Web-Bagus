import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { Experience } from '@/components/sections/Experience';

export function Work() {
  return (
    <Section id="work" title="Work" meta={`${projects.length} projects`}>
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-medium tracking-tight text-accent">
            Selected projects
          </h3>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-accent shadow-card transition-shadow hover:shadow-lift"
          >
            View all projects
            <span className="flex size-8 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </Reveal>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {projects.slice(0, 2).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <Experience />
    </Section>
  );
}
