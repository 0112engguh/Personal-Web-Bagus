import { useState, type CSSProperties } from 'react';
import { ChevronUp } from 'lucide-react';
import { education, skillGroups, workExperience } from '@/data';
import type { Experience as ExperienceEntry } from '@/types';
import { skillColors, skillIcons } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

const skillsByName = new Map(
  skillGroups
    .flatMap((group) => group.items)
    .map((skill) => [skill.name, skill])
);

function Entry({ entry }: { entry: ExperienceEntry }) {
  const [open, setOpen] = useState(true);
  const detailsId = `experience-details-${entry.id}`;
  const current = /present/i.test(entry.period);

  return (
    <li>
      <Reveal>
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface font-mono text-[13px] font-semibold text-accent shadow-card sm:size-12"
          >
            {entry.monogram}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h4 className="text-lg font-semibold tracking-[-0.01em] text-accent sm:text-xl">
                    {entry.company}
                  </h4>
                  {current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-2.5 py-1 font-mono text-[10.5px] font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-emerald-500"
                      />
                      Ongoing
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[15px] text-muted sm:text-base">
                  {entry.role}
                </p>
              </div>

              <div className="flex shrink-0 items-start gap-2">
                <div className="text-right font-mono text-[11px] leading-relaxed text-muted sm:text-xs">
                  <p>{entry.period}</p>
                  <p>{entry.location}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen((value) => !value)}
                  aria-expanded={open}
                  aria-controls={detailsId}
                  aria-label={`${open ? 'Collapse' : 'Expand'} ${entry.company} details`}
                  className="-mr-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface2 hover:text-accent"
                >
                  <ChevronUp
                    className={cn(
                      'size-4 transition-transform duration-300',
                      !open && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div id={detailsId} hidden={!open} className="mt-5">
              <p className="text-[13.5px] leading-relaxed text-muted sm:text-sm">
                {entry.description}
              </p>

              {entry.highlights && (
                <>
                  <p className="mt-5 text-sm font-semibold text-accent">
                    What I&rsquo;ve done
                  </p>
                  <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[13.5px] leading-relaxed text-muted marker:text-muted/50 sm:text-sm">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </>
              )}

              {entry.technologies && entry.technologies.length > 0 && (
                <>
                  <p className="mt-5 text-sm font-semibold text-accent">
                    Technologies &amp; Tools
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {entry.technologies.map((name) => {
                      const skill = skillsByName.get(name);
                      const Icon = skill ? skillIcons[skill.icon] : undefined;
                      return (
                        <li
                          key={name}
                          title={name}
                          className="group flex size-9 items-center justify-center rounded-lg border border-border bg-surface shadow-card"
                        >
                          {Icon ? (
                            <span
                              aria-hidden="true"
                              style={
                                skill
                                  ? ({ '--skill-color': skillColors[skill.icon] } as CSSProperties)
                                  : undefined
                              }
                              className="flex size-[18px] items-center justify-center text-muted transition-colors duration-300 group-hover:text-[var(--skill-color)]"
                            >
                              <Icon size={18} />
                            </span>
                          ) : null}
                          <span className="sr-only">{name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </li>
  );
}

function GroupHeading({ children }: { children: string }) {
  return (
    <h3 className="text-2xl font-semibold tracking-[-0.01em] text-accent">
      {children}
    </h3>
  );
}

export function Experience() {
  return (
    <div className="mt-16">
      <Reveal>
        <GroupHeading>Experience</GroupHeading>
      </Reveal>
      <ol className="mt-6 space-y-9">
        {workExperience.map((entry) => (
          <Entry key={entry.id} entry={entry} />
        ))}
      </ol>

      <Reveal className="mt-14">
        <GroupHeading>Education</GroupHeading>
      </Reveal>
      <ol className="mt-6 space-y-9">
        {education.map((entry) => (
          <Entry key={entry.id} entry={entry} />
        ))}
      </ol>
    </div>
  );
}
