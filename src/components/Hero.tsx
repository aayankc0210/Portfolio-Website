import { motion } from 'framer-motion';
import { Crosshair } from '@/components/Crosshair';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';
import { ASCII_PORTRAIT } from '@/data/asciiPortrait';

const META_SPECS = [
  { key: 'LOC:', value: 'KATHMANDU, NEPAL' },
  { key: 'ROLE:', value: 'CS STUDENT (KU)' },
  { key: 'STACK:', value: 'C / C++ / PYTHON / JS' },
  { key: 'REV:', value: '2026.12' },
] as const;

const ENV_STRIP = [
  { label: '01 // ENV', value: 'ARCH / CACHYOS' },
  { label: '02 // SHELL', value: 'GHOSTTY / FISH' },
  { label: '03 // CORE', value: 'C++ / PYTHON / TS' },
] as const;

export function Hero() {
  return (
    <section
      className="relative grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_360px] lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_480px] border-b-2 border-[var(--border-major)]"
      aria-labelledby="hero-heading"
    >
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      {/* Left: Staged Kinetic Typography + Env Strip */}
      <div className="relative border-b-2 md:border-b-0 md:border-r-2 border-[var(--border-major)] bg-[var(--bg-primary)]/45 flex flex-col justify-between">
        {/* Top Terminal Strip */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 sm:px-7 py-2.5 sm:py-3 border-b border-[var(--border-hairline)] bg-[#080808]/80 font-mono text-[0.65rem] sm:text-[0.6875rem] tracking-[0.1em] sm:tracking-[0.12em] uppercase text-[var(--text-secondary)]">
          <span>
            <span className="text-[var(--text-primary)]">~/PORTFOLIO</span>{' '}
            <span className="text-[#3B82F6]">$</span> WHOAMI
          </span>
          <span>AAYAN K.C. // KU</span>
        </div>

        {/* Center Main Headline & Intro */}
        <div className="px-4 py-8 sm:px-7 md:py-14 md:pr-10 flex flex-col justify-center gap-4 sm:gap-6 flex-1">
          <h1
            id="hero-heading"
            className="font-sans text-[clamp(2rem,8vw,5.75rem)] font-extrabold leading-[0.96] tracking-[-0.04em] uppercase text-[var(--text-primary)] max-w-[14ch]"
          >
            <KineticTextReveal
              text="COMPUTER SCIENCE STUDENT &"
              splitBy="words"
              direction="up"
              distance={28}
              stagger={0.075}
              delay={0.45}
              blur={false}
              maskClassName="pb-1"
            />{' '}
            {/* Bind the last word and blinking cursor together so the cursor never orphans onto a new line */}
            <span className="inline-flex items-baseline whitespace-nowrap">
              <KineticTextReveal
                text="DEVELOPER"
                splitBy="words"
                direction="up"
                distance={28}
                stagger={0.075}
                delay={0.75}
                blur={false}
                maskClassName="pb-1"
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15, delay: 1.0 }}
                className="inline-block w-[0.42ch] h-[0.76em] ml-2 bg-[var(--text-primary)] terminal-cursor shrink-0"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="font-mono text-[clamp(0.75rem,1.05vw,0.875rem)] font-normal tracking-[0.1em] uppercase text-[var(--text-secondary)] leading-[1.6]">
            <KineticTextReveal
              text="UI DESIGN • FULL STACK DEVELOPMENT • HOME LABBING"
              splitBy="words"
              direction="up"
              distance={14}
              stagger={0.035}
              delay={0.85}
              blur={false}
              maskClassName="pb-0.5"
            />
          </p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl"
          >
            Computer science student in Kathmandu who enjoys crafting clean,
            responsive interfaces and tinkering with Linux. Currently building
            web apps, exploring systems programming, and planning out a home
            lab.
          </motion.p>
        </div>

        {/* Bottom Stack & Environment Readout Strip (hidden on mobile) */}
        <div className="hidden md:block overflow-hidden border-t border-[var(--border-hairline)]">
          <div className="grid grid-cols-1 sm:grid-cols-3 -mr-px -mb-px">
            {ENV_STRIP.map((cell, idx) => (
              <motion.div
                key={cell.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 1.05 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="px-4 sm:px-6 py-3 sm:py-4 border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/50 hover:bg-[#0D0D0D]/80 transition-colors space-y-1"
              >
                <div className="font-mono text-[0.625rem] tracking-[0.12em] uppercase text-[var(--text-secondary)]">
                  {cell.label}
                </div>
                <div className="font-mono text-xs font-medium tracking-[0.06em] uppercase text-[var(--text-primary)]">
                  {cell.value}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Framed ASCII Portrait (Kinetic Line-by-Line Reveal) + Metadata Box */}
      <aside
        className="flex flex-col justify-between gap-4 p-4 sm:p-6 bg-[var(--bg-primary)]/50"
        aria-label="Developer Portrait and Specifications"
      >
        {/* ASCII Art Frame */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-primary)]/85 overflow-hidden transition-colors hover:border-[var(--border-major)]">
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--border-hairline)] bg-[#080808] font-mono text-[0.625rem] tracking-[0.12em] uppercase text-[var(--text-secondary)]">
            <span>FIG. 01 // PORTRAIT</span>
            <span>AasciiI</span>
          </div>
          <div className="p-2 sm:p-2.5 flex items-center justify-center overflow-hidden">
            {/* Explicit px sizing keeps all 113 ASCII columns within the frame even as root rem scales */}
            <pre
              aria-hidden="true"
              className="font-mono text-[clamp(2.5px,1.15vw,4.5px)] md:text-[4.3px] lg:text-[5.2px] xl:text-[5.9px] leading-[0.95] tracking-normal text-[var(--text-primary)]/90 select-none whitespace-pre"
            >
              <KineticTextReveal
                text={ASCII_PORTRAIT}
                splitBy="lines"
                direction="up"
                distance={6}
                stagger={0.011}
                delay={0.65}
                blur={false}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-start whitespace-pre"
                maskClassName="pb-0 block leading-[0.95]"
                segmentClassName="block leading-[0.95]"
              />
            </pre>
          </div>
        </div>

        {/* Metadata Table */}
        <motion.dl
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/80"
        >
          {META_SPECS.map((spec) => (
            <div
              key={spec.key}
              className="grid grid-cols-[76px_1fr] sm:grid-cols-[88px_1fr] items-baseline px-3 py-2.5 sm:px-3.5 sm:py-2.5 border-b last:border-b-0 border-[var(--border-hairline)] font-mono text-[0.6875rem] sm:text-xs tracking-[0.08em] uppercase transition-colors hover:bg-[#0D0D0D]/85"
            >
              <dt className="text-[var(--text-secondary)] font-medium">
                {spec.key}
              </dt>
              <dd className="text-[var(--text-primary)] font-medium text-right">
                {spec.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </aside>
    </section>
  );
}
