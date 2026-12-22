import type { ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import {
  ArrowUpRight,
  Camera,
  Code2,
  Download,
  type LucideIcon,
} from 'lucide-react';
import { personalInfo, socialLinks } from '@/data';
import { socialIcons } from '@/components/ui/icons';
import { EASE } from '@/lib/motion';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function InlineTag({
  children,
  tone,
  icon: Icon,
}: {
  children: ReactNode;
  tone: 'amber' | 'rose';
  icon: LucideIcon;
}) {
  return (
    <span
      className={
        tone === 'amber'
          ? 'inline-flex items-center gap-1.5 rounded-md bg-amber-100/80 px-1.5 py-0.5 align-middle text-xs font-medium text-amber-800 dark:bg-amber-500/10 dark:text-amber-300'
          : 'inline-flex items-center gap-1.5 rounded-md bg-rose-100/70 px-1.5 py-0.5 align-middle text-xs font-medium text-rose-800 dark:bg-rose-500/10 dark:text-rose-300'
      }
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <header id="home" className="scroll-mt-28">
      <motion.div
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate="show"
      >
        <motion.div
          variants={reduceMotion ? undefined : item}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-surface2 shadow-card">
            <img
              src={personalInfo.bannerUrl}
              width={1280}
              height={717}
              alt="Dithered night scene with bright projection beams and a glowing screen"
              className="aspect-[2/1] w-full object-cover object-center sm:aspect-[3/1]"
            />
          </div>
          <img
            src={personalInfo.avatarUrl}
            width={721}
            height={721}
            alt={`Portrait of ${personalInfo.name}`}
            className="absolute -bottom-10 left-5 size-20 rounded-full border-4 border-bg object-cover object-center shadow-card sm:-bottom-12 sm:left-6 sm:size-24"
          />
        </motion.div>

        <motion.div
          variants={reduceMotion ? undefined : item}
          className="mt-3 flex items-center justify-end"
        >
          <div className="-mr-1.5 flex items-center gap-0.5">
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.icon];
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} — ${link.handle}`}
                  title={link.label}
                  className="inline-flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface2 hover:text-accent"
                >
                  {Icon ? <Icon size={17} /> : null}
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div variants={reduceMotion ? undefined : item} className="mt-3">
          <h1 className="text-lg font-semibold uppercase tracking-[0.05em] text-accent sm:text-xl">
            {personalInfo.name}
          </h1>
          <p className="mt-0.5 text-sm text-muted">{personalInfo.title}</p>
        </motion.div>

        <motion.div
          variants={reduceMotion ? undefined : item}
          className="mt-7 space-y-3.5 text-[15px] leading-relaxed text-muted sm:text-base"
        >
          <p>
            I&rsquo;m a{' '}
            <InlineTag tone="amber" icon={Code2}>
              Frontend Developer
            </InlineTag>{' '}
            and{' '}
            <InlineTag tone="rose" icon={Camera}>
              Photographer
            </InlineTag>{' '}
            based in Depok, Indonesia. I care about clean, functional web
            experiences — from design systems to interactive interfaces, with a
            photographer&rsquo;s eye for framing.
          </p>
          <p>
            Currently studying Informatics Engineering at{' '}
            <span className="font-medium text-subtle">
              Universitas Indraprasta PGRI
            </span>
            . Open for work and collaborations.
          </p>
        </motion.div>

        <motion.div
          variants={reduceMotion ? undefined : item}
          className="mt-6 flex flex-wrap items-center gap-2.5"
        >
          <motion.a
            href={`mailto:${personalInfo.email}`}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-[13px] font-medium text-accent shadow-card transition-shadow hover:shadow-lift"
          >
            Get in touch
            <ArrowUpRight
              className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.a>
          <a
            href={personalInfo.cvUrl}
            download
            aria-label="Download resume (PDF)"
            className="inline-flex h-11 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium text-muted transition-colors hover:text-accent"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Resume
          </a>
        </motion.div>
      </motion.div>
    </header>
  );
}
