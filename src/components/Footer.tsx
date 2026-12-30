import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Crosshair } from '@/components/Crosshair';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';
import { isInitialBoot } from '@/lib/bootState';

const FOOTER_LINKS = [
  { label: 'GITHUB', href: 'https://github.com/aayankc0210' },
  {
    label: 'LINKEDIN',
    href: 'https://www.linkedin.com/in/aayan-k-c-9a9b41304/',
  },
  { label: 'EMAIL', href: 'mailto:developer.akc.1001@gmail.com' },
] as const;

export function Footer() {
  const { pathname } = useLocation();
  const baseDelay = isInitialBoot() ? 0.55 : 0.2;

  // About Me already ends with the full 6-link Socials & Direct Contact grid.
  if (pathname === '/about') {
    return null;
  }

  return (
    <motion.footer
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: baseDelay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 sm:px-7 py-4 border-b-2 border-[var(--border-major)] bg-[#080808]/85"
    >
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.6875rem] tracking-[0.03em] uppercase text-[var(--text-secondary)]">
        <span className="text-[var(--text-primary)] font-semibold">
          <KineticTextReveal
            text="AAYAN K.C."
            splitBy="words"
            direction="up"
            distance={10}
            stagger={0.04}
            delay={baseDelay + 0.05}
            blur={false}
            maskClassName="pb-0"
          />
        </span>
        <span aria-hidden="true">&bull;</span>
        <span>
          <KineticTextReveal
            text="KATHMANDU, NEPAL"
            splitBy="words"
            direction="up"
            distance={10}
            stagger={0.04}
            delay={baseDelay + 0.12}
            blur={false}
            maskClassName="pb-0"
          />
        </span>
      </div>

      <div
        className="flex flex-wrap items-center gap-1.5"
        aria-label="Direct contact links"
      >
        {FOOTER_LINKS.map((link, idx) => (
          <motion.a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: baseDelay + 0.1 + idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-primary)]/80 font-mono text-[0.6875rem] font-medium tracking-[0.03em] uppercase text-[var(--text-primary)] hover:border-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-colors"
          >
            <span>{link.label}</span>
            <ArrowUpRight
              className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.a>
        ))}
      </div>
    </motion.footer>
  );
}
