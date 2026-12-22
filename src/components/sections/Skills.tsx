import { skillGroups } from '@/data';
import { skillColors, skillIcons } from '@/components/ui/icons';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

const allSkills = skillGroups.flatMap((group) => group.items);

export function Skills() {
  return (
    <Section
      id="skills"
      title="Tech Stack"
      meta={`${allSkills.length} tools & technologies`}
    >
      <Reveal>
        <ul className="flex flex-wrap gap-2">
          {allSkills.map((skill) => {
            const Icon = skillIcons[skill.icon];
            return (
              <li
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-[18px] shrink-0 items-center justify-center',
                    skillColors[skill.icon]
                  )}
                >
                  {Icon ? <Icon size={18} /> : null}
                </span>
                <span className="text-[13px] font-medium text-subtle">
                  {skill.name}
                </span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
