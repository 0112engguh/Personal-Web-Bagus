import { ArrowUpRight } from 'lucide-react';
import type { GitHubDay } from '@/types';
import { githubActivity } from '@/data/github-activity';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

const levelClasses = [
  'bg-surface2',
  'bg-amber-200 dark:bg-amber-900/70',
  'bg-amber-300 dark:bg-amber-700/80',
  'bg-amber-500 dark:bg-amber-500/80',
  'bg-amber-700 dark:bg-amber-300',
];

const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

const monthFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
});

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const parseDate = (date: string) => new Date(`${date}T00:00:00Z`);

const days = githubActivity.days;
const firstDate = parseDate(days[0].date);
const lastDate = parseDate(days[days.length - 1].date);
const byDate = new Map(days.map((day) => [day.date, day]));
const firstDayOf = (week: (GitHubDay | null)[]) =>
  week.find((day): day is GitHubDay => day !== null);

const weeks: (GitHubDay | null)[][] = [];
const start = new Date(firstDate);
start.setUTCDate(start.getUTCDate() - start.getUTCDay());

for (
  let cursor = start;
  cursor <= lastDate;
  cursor = new Date(cursor.getTime() + 7 * 24 * 60 * 60 * 1000)
) {
  const week: (GitHubDay | null)[] = [];
  for (let offset = 0; offset < 7; offset++) {
    const date = new Date(cursor.getTime() + offset * 24 * 60 * 60 * 1000);
    if (date > lastDate) {
      week.push(null);
      continue;
    }
    const key = date.toISOString().slice(0, 10);
    week.push(byDate.get(key) ?? { date: key, count: 0, level: 0 });
  }
  weeks.push(week);
}

const monthLabels = weeks.map((week, index) => {
  const day = firstDayOf(week);
  if (!day) return '';
  const month = monthFormat.format(parseDate(day.date));
  if (index === 0) return month;
  const previous = firstDayOf(weeks[index - 1]);
  return previous && monthFormat.format(parseDate(previous.date)) === month
    ? ''
    : month;
});

const activeDays = days.filter((day) => day.count > 0).length;
const syncedLabel = dateFormat.format(parseDate(githubActivity.syncedAt));
const profileUrl = `https://github.com/${githubActivity.username}`;

export function GitHubActivity() {
  return (
    <Section
      id="github"
      title="GitHub Activity"
      meta="Last 12 months"
    >
      <Reveal>
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
                Contribution graph
              </p>
              <p className="mt-1.5 text-sm text-muted">
                <span className="text-2xl font-semibold tracking-[-0.02em] text-accent">
                  {githubActivity.total.toLocaleString('en-US')}
                </span>{' '}
                contributions in the last year
              </p>
            </div>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-surface2/60 px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:text-accent"
            >
              @{githubActivity.username}
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div
            className="mt-5 overflow-x-auto pb-1"
            tabIndex={0}
            role="region"
            aria-label="GitHub contribution graph"
          >
            <div className="min-w-[740px]" aria-hidden="true">
              <div className="ml-[30px] flex gap-[3px]">
                {weeks.map((_, index) => (
                  <span
                    key={index}
                    className="w-[10px] shrink-0 whitespace-nowrap font-mono text-[9px] uppercase text-muted"
                  >
                    {monthLabels[index]}
                  </span>
                ))}
              </div>

              <div className="mt-1.5 flex gap-1.5">
                <div className="flex w-6 shrink-0 flex-col gap-[3px]">
                  {dayLabels.map((label, index) => (
                    <span
                      key={index}
                      className="flex h-[10px] items-center font-mono text-[9px] leading-none text-muted"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="flex gap-[3px]">
                  {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-[3px]">
                      {week.map((day, dayIndex) =>
                        day ? (
                          <span
                            key={day.date}
                            title={`${day.count} ${
                              day.count === 1 ? 'contribution' : 'contributions'
                            } on ${dateFormat.format(parseDate(day.date))}`}
                            className={cn(
                              'size-[10px] rounded-[2px]',
                              levelClasses[day.level] ?? levelClasses[0]
                            )}
                          />
                        ) : (
                          <span
                            key={`empty-${dayIndex}`}
                            className="size-[10px]"
                          />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-border pt-3">
            <p className="font-mono text-[10px] text-muted">
              Updated {syncedLabel} · {activeDays} active days
            </p>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted">
              Less
              {levelClasses.map((level, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className={cn('size-[10px] rounded-[2px]', level)}
                />
              ))}
              More
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
