import { Grid2x2, Terminal } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { Crosshair } from '@/components/Crosshair';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';

const NAV_ROUTES = [
  { label: '01 // PROJECTS', to: '/' },
  { label: '02 // ABOUT ME', to: '/about' },
  { label: '03 // EXPERIENCE', to: '/experience' },
] as const;

interface HeaderProps {
  rainEnabled: boolean;
  onSetRain: (enabled: boolean) => void;
}

export function Header({ rainEnabled, onSetRain }: HeaderProps) {
  return (
    <header className="relative grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4 lg:gap-6 px-5 sm:px-7 py-[18px] border-b-2 border-[var(--border-major)] bg-[#080808]/85">
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      {/* Brand (Left Column) */}
      <Link
        to="/"
        className="group flex flex-col gap-0.5 w-fit justify-self-start"
      >
        <span className="font-mono text-[0.8125rem] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)] transition-opacity group-hover:opacity-80">
          <KineticTextReveal
            text="CS STUDENT // DEV PORTFOLIO"
            splitBy="words"
            direction="up"
            distance={12}
            stagger={0.04}
            delay={0.3}
            blur={false}
            maskClassName="pb-0"
          />
        </span>
        <span className="font-mono text-[0.6875rem] font-normal tracking-[0.12em] uppercase text-[var(--text-secondary)]">
          <KineticTextReveal
            text="INDEX v1.0"
            splitBy="characters"
            direction="up"
            distance={8}
            stagger={0.02}
            delay={0.45}
            blur={false}
            maskClassName="pb-0"
          />
        </span>
      </Link>

      {/* Top-Right Sleek Segmented Background Mode Switch */}
      <div
        className="flex items-center gap-2 justify-self-end lg:order-3"
        role="group"
        aria-label="Background mode switch"
      >
        <span className="hidden sm:inline font-mono text-[0.625rem] tracking-[0.14em] uppercase text-[var(--text-secondary)]">
          BG
        </span>
        <div className="inline-flex border border-[#4A4A46] bg-[#060606] p-[2px]">
          <button
            type="button"
            onClick={() => onSetRain(true)}
            aria-pressed={rainEnabled}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.08em] uppercase border-b-2 transition-colors cursor-pointer ${
              rainEnabled
                ? 'bg-[#1A1A18] text-[var(--text-primary)] font-semibold border-[#3B82F6]'
                : 'bg-transparent text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
            }`}
          >
            <Terminal className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>MATRIX</span>
          </button>

          <button
            type="button"
            onClick={() => onSetRain(false)}
            aria-pressed={!rainEnabled}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.08em] uppercase border-b-2 transition-colors cursor-pointer ${
              !rainEnabled
                ? 'bg-[#1A1A18] text-[var(--text-primary)] font-semibold border-[#3B82F6]'
                : 'bg-transparent text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
            }`}
          >
            <Grid2x2 className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>GRID</span>
          </button>
        </div>
      </div>

      {/* Symmetrical Center Navigation */}
      <nav
        className="col-span-2 lg:col-span-1 lg:order-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 pt-3 lg:pt-0 border-t lg:border-t-0 border-[var(--border-hairline)]"
        aria-label="Primary Navigation"
      >
        {NAV_ROUTES.map((item, idx) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `inline-flex items-center gap-1 font-mono text-[0.6875rem] sm:text-xs font-medium tracking-[0.08em] uppercase py-1 border-b transition-colors duration-150 focus-visible:outline-none ${
                isActive
                  ? 'text-[var(--text-primary)] border-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:border-[var(--text-primary)]'
              }`
            }
          >
            <KineticTextReveal
              text={item.label}
              splitBy="words"
              direction="up"
              distance={10}
              stagger={0.03}
              delay={0.35 + idx * 0.08}
              blur={false}
              maskClassName="pb-0"
            />
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
