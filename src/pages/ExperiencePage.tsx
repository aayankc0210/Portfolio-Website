import { motion } from 'framer-motion';
import { Crosshair } from '@/components/Crosshair';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';

interface ExperienceItem {
  code: string;
  period: string;
  role: string;
  organization: string;
  details: string;
}

const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    code: 'EXP-01',
    period: 'PRESENT',
    role: 'B.SC. IN COMPUTER SCIENCE',
    organization: 'KATHMANDU UNIVERSITY (KU)',
    details:
      'Studying core computer science topics including data structures, algorithms, operating systems, databases, and computer architecture while building practical semester projects.',
  },
];

export function ExperiencePage() {
  return (
    <div className="relative border-b-2 border-[var(--border-major)]">
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      {/* Page Header */}
      <div className="relative px-5 py-12 sm:px-7 md:py-16 border-b-2 border-[var(--border-major)] bg-[var(--bg-primary)]/55 space-y-4">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />
        <span className="block font-mono text-xs tracking-[0.12em] uppercase text-[var(--text-secondary)]">
          <KineticTextReveal
            text="03 // EXPERIENCE"
            splitBy="characters"
            direction="up"
            distance={10}
            stagger={0.018}
            delay={0.05}
            blur={false}
            maskClassName="pb-0"
          />
        </span>
        <h1 className="font-sans text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] uppercase text-[var(--text-primary)]">
          <KineticTextReveal
            text="EDUCATION &"
            splitBy="words"
            direction="up"
            distance={24}
            stagger={0.06}
            delay={0.12}
            blur={false}
            maskClassName="pb-1"
          />{' '}
          <span className="inline-flex items-baseline whitespace-nowrap">
            <KineticTextReveal
              text="TIMELINE"
              splitBy="words"
              direction="up"
              distance={24}
              stagger={0.06}
              delay={0.24}
              blur={false}
              maskClassName="pb-1"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15, delay: 0.5 }}
              className="inline-block w-[0.42ch] h-[0.76em] ml-2 bg-[var(--text-primary)] terminal-cursor shrink-0"
              aria-hidden="true"
            />
          </span>
        </h1>
      </div>

      {/* Timeline Rows */}
      <div className="divide-y divide-[var(--border-hairline)]">
        {EXPERIENCE_ITEMS.map((item, idx) => (
          <motion.article
            key={item.code}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.25 + idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 md:grid-cols-[200px_1fr] bg-[var(--bg-primary)]/70 hover:bg-[#0C0C0C] transition-colors"
          >
            <div className="px-5 sm:px-7 py-6 md:border-r border-[var(--border-hairline)] flex md:flex-col justify-between md:justify-start gap-2">
              <span className="font-mono text-xs font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
                {item.period}
              </span>
              <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--text-secondary)]">
                {item.code}
              </span>
            </div>

            <div className="px-5 sm:px-7 py-6 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h2 className="font-sans text-base sm:text-lg font-bold tracking-[-0.02em] uppercase text-[var(--text-primary)]">
                  {item.role}
                </h2>
                <span className="font-mono text-[0.6875rem] tracking-[0.08em] uppercase text-[var(--text-secondary)]">
                  {item.organization}
                </span>
              </div>
              <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                {item.details}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
