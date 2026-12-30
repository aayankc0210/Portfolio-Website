import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import { Crosshair } from '@/components/Crosshair';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';

const SETUP_ROWS = [
  { key: 'OS:', value: 'CACHYOS x86_64 • LINUX 7.4' },
  { key: 'DE / WM:', value: 'KDE PLASMA 6.8.4 (WAYLAND)' },
  { key: 'SHELL:', value: 'FISH 4.10 • GHOSTTY' },
  { key: 'HOST:', value: 'LEGION 5 15AHP10 (83M0)' },
  { key: 'CPU:', value: 'RYZEN 7 260 (16) @ 5.10 GHZ' },
  { key: 'GPU:', value: 'RTX 5060 • RADEON 780M' },
  { key: 'DISPLAY:', value: '2560×1600 @ 165HZ • 16G BTRFS' },
] as const;

const PROFILE_ROWS = [
  { key: 'LOC:', value: 'KATHMANDU, NEPAL' },
  { key: 'UNIVERSITY:', value: 'KATHMANDU UNIVERSITY (KU)' },
  { key: 'DEGREE:', value: 'B.SC. COMPUTER SCIENCE' },
  { key: 'FOCUS:', value: 'UI DESIGN & HOME LABBING' },
  { key: 'STACK:', value: 'C / C++ / PYTHON / JS / TS' },
] as const;

const FOCUS_AREAS = [
  {
    code: '01',
    title: 'UI & DESIGN',
    detail:
      'I care a lot about how software looks and feels. I enjoy building responsive layouts, tuning typography, and making interfaces that stay clean across every screen size.',
  },
  {
    code: '02',
    title: 'HOME LABBING',
    detail:
      'I am getting into home labbing to run my own services, learn more about Linux networking, and experiment with self hosted setups on my own hardware.',
  },
  {
    code: '03',
    title: 'SYSTEMS & CODE',
    detail:
      'Alongside UI work, I like digging into C, C++, and Python through university coursework and desktop projects to understand what happens underneath.',
  },
] as const;

interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: ReactNode;
}

const ICON_CLASS = 'w-4 h-4 shrink-0';

const SOCIAL_LINKS: Array<SocialLink> = [
  {
    label: 'GITHUB',
    handle: '@aayankc0210',
    href: 'https://github.com/aayankc0210',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.04 11.04 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    label: 'LINKEDIN',
    handle: 'in/aayan-k-c',
    href: 'https://www.linkedin.com/in/aayan-k-c-9a9b41304/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.14V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z" />
      </svg>
    ),
  },
  {
    label: 'X / TWITTER',
    handle: '@Kc12Aayan',
    href: 'https://x.com/Kc12Aayan',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    label: 'EMAIL',
    handle: 'developer.akc.1001@gmail.com',
    href: 'mailto:developer.akc.1001@gmail.com',
    icon: <Mail className={ICON_CLASS} aria-hidden="true" />,
  },
  {
    label: 'INSTAGRAM',
    handle: '@kcaayan100',
    href: 'https://www.instagram.com/kcaayan100/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className={ICON_CLASS} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'FACEBOOK',
    handle: '@kcaayan100',
    href: 'https://www.facebook.com/kcaayan100',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14-2.72 0-4.64 1.66-4.64 4.7V9.5H7v4h3V22h4v-8.5Z" />
      </svg>
    ),
  },
];

export function AboutPage() {
  return (
    <div className="relative border-b-2 border-[var(--border-major)]">
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      {/* Page Header */}
      <section className="relative grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_460px] border-b-2 border-[var(--border-major)]">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        <div className="px-4 py-8 sm:px-7 md:py-16 border-b-2 md:border-b-0 md:border-r-2 border-[var(--border-major)] bg-[var(--bg-primary)]/45 space-y-4 sm:space-y-5 flex flex-col justify-center">
          <span className="block font-mono text-xs tracking-[0.12em] uppercase text-[var(--text-secondary)]">
            <KineticTextReveal
              text="02 // ABOUT ME"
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
              text="ENGINEERING STUDENT, BUILDER &"
              splitBy="words"
              direction="up"
              distance={24}
              stagger={0.06}
              delay={0.12}
              blur={false}
              maskClassName="pb-1"
            />{' '}
            <span className="inline-flex flex-wrap sm:flex-nowrap items-baseline">
              <KineticTextReveal
                text="PROBLEM"
                splitBy="words"
                direction="up"
                distance={24}
                stagger={0.06}
                delay={0.34}
                blur={false}
                maskClassName="pb-1"
              />{' '}
              <span className="inline-flex items-baseline whitespace-nowrap ml-[0.28em]">
                <KineticTextReveal
                  text="SOLVER"
                  splitBy="words"
                  direction="up"
                  distance={24}
                  stagger={0.06}
                  delay={0.4}
                  blur={false}
                  maskClassName="pb-1"
                />
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15, delay: 0.65 }}
                  className="inline-block w-[0.42ch] h-[0.76em] ml-2 bg-[var(--text-primary)] terminal-cursor shrink-0"
                  aria-hidden="true"
                />
              </span>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl"
          >
            I am a Computer Science student at Kathmandu University with a
            strong interest in responsive, good looking UI. I like spending time
            on the visual details that make an interface feel natural and
            enjoyable to use.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl"
          >
            Outside of classes, I work on semester and personal projects,
            customize my CachyOS KDE Plasma setup, and plan out my own home lab
            for self hosting and experimenting with Linux.
          </motion.p>
        </div>

        {/* Right Column: Compact Setup Flex + Profile Specs */}
        <aside className="p-4 sm:p-6 bg-[var(--bg-primary)]/50 flex flex-col justify-center gap-3">
          {/* Compact Concatenated Setup Box */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/75"
          >
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--border-hairline)] bg-[#080808]/80 font-mono text-[0.625rem] tracking-[0.12em] uppercase">
              <span className="text-[var(--text-primary)] font-semibold">
                DAILY DRIVER // RIG
              </span>
              <a
                href="https://cachyos.org"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-[#4ADE80] hover:underline underline-offset-4"
              >
                <span className="w-1.5 h-1.5 bg-[#22C55E]" aria-hidden="true" />
                <span>CACHYOS</span>
                <ArrowUpRight
                  className="w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
            <dl>
              {SETUP_ROWS.map((row) => (
                <div
                  key={row.key}
                  className="grid grid-cols-[74px_1fr] items-baseline gap-2 px-3.5 py-2 border-b last:border-b-0 border-[var(--border-hairline)] font-mono text-[0.625rem] sm:text-[0.6875rem] tracking-[0.04em] sm:tracking-[0.06em] uppercase transition-colors hover:bg-[#0D0D0D]/85"
                >
                  <dt className="text-[var(--text-secondary)]">
                    {row.key}
                  </dt>
                  <dd className="text-[var(--text-primary)] text-right break-words">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Profile Table */}
          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/75"
          >
            {PROFILE_ROWS.map((row) => (
              <div
                key={row.key}
                className="grid grid-cols-[90px_1fr] items-baseline gap-2 px-3.5 py-2.5 border-b last:border-b-0 border-[var(--border-hairline)] font-mono text-[0.625rem] sm:text-[0.6875rem] tracking-[0.06em] sm:tracking-[0.08em] uppercase transition-colors hover:bg-[#0D0D0D]/85"
              >
                <dt className="text-[var(--text-secondary)]">
                  {row.key}
                </dt>
                <dd className="text-[var(--text-primary)] text-right break-words">
                  {row.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </aside>
      </section>

      {/* Focus Areas */}
      <section className="relative border-b-2 border-[var(--border-major)]">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[var(--border-hairline)] bg-[#080808]/75">
          <h2 className="font-mono text-xs font-semibold tracking-[0.1em] uppercase text-[var(--text-primary)]">
            <KineticTextReveal
              text="AREAS OF INTEREST"
              splitBy="words"
              direction="up"
              distance={10}
              stagger={0.04}
              delay={0.35}
              blur={false}
              maskClassName="pb-0"
            />
          </h2>
          <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--text-secondary)]">
            [03]
          </span>
        </div>

        {/* Cell borders + negative margin replace gap-px bg-border so cards stay transparent while animating in */}
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 -mr-px -mb-px">
            {FOCUS_AREAS.map((area, idx) => (
              <motion.div
                key={area.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.4 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-5 sm:p-6 border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/50 hover:bg-[#0C0C0C]/80 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.08em] uppercase">
                  <span className="text-[var(--text-primary)] font-semibold">
                    {area.title}
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    [{area.code}]
                  </span>
                </div>
                <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
                  {area.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Socials & Contact Links (3x2 grid) */}
      <section>
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[var(--border-hairline)] bg-[#080808]/75">
          <h2 className="font-mono text-xs font-semibold tracking-[0.1em] uppercase text-[var(--text-primary)]">
            <KineticTextReveal
              text="SOCIALS & DIRECT CONTACT"
              splitBy="words"
              direction="up"
              distance={10}
              stagger={0.04}
              delay={0.5}
              blur={false}
              maskClassName="pb-0"
            />
          </h2>
          <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--text-secondary)]">
            [06 LINKS]
          </span>
        </div>

        <div className="overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 -mr-px -mb-px">
            {SOCIAL_LINKS.map((link, idx) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.55 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-center justify-between gap-4 p-5 sm:p-6 border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/50 hover:bg-[var(--text-primary)] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="p-2 border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)] group-hover:border-[var(--bg-primary)]/30 group-hover:bg-[var(--bg-primary)] group-hover:text-[var(--text-primary)] transition-colors shrink-0">
                    {link.icon}
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-mono text-xs font-semibold tracking-[0.1em] uppercase text-[var(--text-primary)] group-hover:text-[var(--bg-primary)]">
                      {link.label}
                    </div>
                    <div className="font-mono text-[0.6875rem] tracking-[0.04em] text-[var(--text-secondary)] group-hover:text-[var(--bg-primary)]/80 truncate">
                      {link.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--bg-primary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  aria-hidden="true"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
