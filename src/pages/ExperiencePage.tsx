import { motion } from 'framer-motion';
import { Crosshair } from '@/components/Crosshair';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';

interface ExperienceItem {
  code: string;
  period: string;
  role: string;
  organization: string;
  details: string;
  highlights?: Array<string>;
  logo?: string;
  monogram?: string;
}

const EXPERIENCE_ITEMS: Array<ExperienceItem> = [
  {
    code: 'EXP-01',
    period: 'PRESENT',
    role: 'B.SC. IN COMPUTER SCIENCE',
    organization: 'KATHMANDU UNIVERSITY (KU)',
    logo: './logos/ku.svg',
    details:
      'Studying core computer science topics including data structures, algorithms, operating systems, databases, and computer architecture while building practical semester projects.',
  },
  {
    code: 'EXP-02',
    period: '2025 // 3 MONTHS',
    role: 'COMPUTER TEACHER',
    organization: 'GOTHATAR ENGLISH SECONDARY SCHOOL',
    logo: './logos/gess.png',
    details:
      'Taught computer science to secondary school students during the break between Grade 11 and Grade 12. Focused on breaking down programming basics and everyday computing concepts in a clear, approachable way.',
  },
  {
    code: 'EXP-03',
    period: '2024 // 2025',
    role: 'CLUB PRESIDENT',
    organization: 'LIVERPOOL INTERNATIONAL COLLEGE, SANKHAMUL',
    logo: './logos/liverpool.png',
    details:
      'Led the student tech club and coordinated workshops, talks, and campus events aimed at getting more students interested in building practical tech projects.',
    highlights: [
      'Drone Building and Operation Program',
      'AI Overview Classes',
      'Cybersecurity Awareness Sessions',
      'Tech Exhibition Events showcasing student built projects',
    ],
  },
  {
    code: 'EXP-04',
    period: 'PRE 2024',
    role: 'SECONDARY EDUCATION EXAMINATION (SEE)',
    organization: 'OCCIDENTAL PUBLIC SCHOOL',
    logo: './logos/ops.png',
    details:
      'Completed my Secondary Education Examination at Occidental Public School in Anamnagar, Kathmandu, where I first got curious about computers and how software works.',
  },
];

export function ExperiencePage() {
  return (
    <div className="relative border-b-2 border-[var(--border-major)]">
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      {/* Page Header */}
      <div className="relative px-4 py-8 sm:px-7 md:py-16 border-b-2 border-[var(--border-major)] bg-[var(--bg-primary)]/55 space-y-4">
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
        <h1 className="font-sans text-[clamp(1.75rem,7vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] uppercase text-[var(--text-primary)]">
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
            className="group grid grid-cols-1 md:grid-cols-[200px_1fr] bg-[var(--bg-primary)]/60 hover:bg-[#0C0C0C]/80 transition-colors"
          >
            <div className="px-4 sm:px-7 pt-5 pb-2 md:py-6 md:border-r border-[var(--border-hairline)] flex md:flex-col justify-between md:justify-start gap-2">
              <span className="font-mono text-xs font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
                {item.period}
              </span>
              <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--text-secondary)]">
                {item.code}
              </span>
            </div>

            <div className="px-4 sm:px-7 pb-6 pt-2 md:py-6 flex items-start gap-4">
              {/* Monochrome Framed Institution Logo */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 border border-[var(--border-hairline)] bg-[#0A0A0A] p-2 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[var(--border-major)] transition-colors">
                {item.logo ? (
                  <img
                    src={item.logo}
                    alt={`${item.organization} logo`}
                    className="w-full h-full object-contain grayscale contrast-125 brightness-110 group-hover:grayscale-0 transition-all duration-200"
                  />
                ) : (
                  <span className="font-mono text-[0.625rem] font-semibold tracking-[0.08em] uppercase text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                    {item.monogram}
                  </span>
                )}
              </div>

              <div className="space-y-3 min-w-0 flex-1">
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

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="pt-1 space-y-1.5 max-w-3xl">
                    {item.highlights.map((point, pointIdx) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-mono text-xs text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span className="text-[#3B82F6] shrink-0">
                          {String(pointIdx + 1).padStart(2, '0')}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom "More to Come" Terminal Status Block */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="border-t-2 border-[var(--border-major)] bg-[#080808]/80 px-4 sm:px-7 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-[#4ADE80]">
            <span className="w-1.5 h-1.5 bg-[#22C55E]" aria-hidden="true" />
            <span>EXP-05 // COMPILING</span>
          </div>
          <p className="font-mono text-sm sm:text-base font-semibold tracking-[0.04em] uppercase text-[var(--text-primary)]">
            MORE TO COME. LET ME COOK.
            <span
              className="inline-block w-[0.5ch] h-[0.9em] ml-1.5 align-middle bg-[var(--text-primary)] terminal-cursor"
              aria-hidden="true"
            />
          </p>
          <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)]">
            Still early in the journey. More projects, roles, and milestones on
            the way.
          </p>
        </div>

        <span className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-[var(--text-secondary)] shrink-0">
          STATUS: IN PROGRESS
        </span>
      </motion.div>
    </div>
  );
}
