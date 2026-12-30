import { AnimatePresence, motion } from 'framer-motion';
import { Grid2x2, Menu, Terminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock background scroll and bind Escape while the mobile drawer is open, restoring prior overflow on cleanup.
  useEffect(() => {
    if (!mobileMenuOpen) {return;}

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {setMobileMenuOpen(false);}
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* 1fr auto 1fr keeps center navigation optically centered regardless of brand vs toggle width */}
      <header className="relative flex items-center justify-between md:grid md:grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-6 px-4 sm:px-7 py-3.5 sm:py-[18px] border-b-2 border-[var(--border-major)] bg-[#080808]/85">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        {/* Brand (Left Column) */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex flex-col gap-0.5 min-w-0 md:w-fit md:justify-self-start"
        >
          <span className="font-mono text-xs sm:text-[0.8125rem] font-semibold tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[var(--text-primary)] transition-opacity group-hover:opacity-80">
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
          <span className="font-mono text-[0.65rem] sm:text-[0.6875rem] font-normal tracking-[0.12em] uppercase text-[var(--text-secondary)]">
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

        {/* Mobile Menu Trigger (< md only) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-sidebar"
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-2 border border-[var(--border-major)] bg-[#060606] font-mono text-[0.6875rem] font-medium tracking-[0.1em] uppercase text-[var(--text-primary)] active:bg-[#1A1A18] transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
          <span>MENU</span>
        </button>

        {/* Desktop/Tablet Background Mode Switch (>= md) */}
        <div
          className="hidden md:flex items-center gap-2 justify-self-end lg:order-3"
          role="group"
          aria-label="Background mode switch"
        >
          <span className="font-mono text-[0.625rem] tracking-[0.14em] uppercase text-[var(--text-secondary)]">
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

        {/* Desktop/Tablet Symmetrical Center Navigation (>= md) */}
        <nav
          className="hidden md:flex md:col-span-2 lg:col-span-1 lg:order-2 flex-wrap items-center justify-center gap-x-8 gap-y-2.5 pt-3 lg:pt-0 border-t lg:border-t-0 border-[var(--border-hairline)]"
          aria-label="Primary Navigation"
        >
          {NAV_ROUTES.map((item, idx) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-1 font-mono text-xs font-medium tracking-[0.08em] uppercase py-1 border-b transition-colors duration-150 focus-visible:outline-none ${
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

      {/* Collapsible Mobile Sidebar Drawer (< md only) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-[#040404]/85"
              aria-hidden="true"
            />

            {/* Right-Anchored Architectural Sidebar */}
            <motion.aside
              id="mobile-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 w-[280px] max-w-[85vw] border-l-2 border-[var(--border-major)] bg-[#060606] flex flex-col justify-between"
            >
              <div>
                {/* Sidebar Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b-2 border-[var(--border-major)] bg-[#0A0A0A]">
                  <span className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[var(--text-primary)]">
                    NAV // INDEX
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--border-hairline)] font-mono text-[0.65rem] tracking-[0.1em] uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    <span>CLOSE</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Vertical Route Links */}
                <nav
                  className="divide-y divide-[var(--border-hairline)] border-b-2 border-[var(--border-major)]"
                  aria-label="Mobile Primary Navigation"
                >
                  {NAV_ROUTES.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-5 py-4 font-mono text-xs tracking-[0.1em] uppercase transition-colors ${
                          isActive
                            ? 'bg-[#121210] text-[var(--text-primary)] font-semibold border-l-2 border-l-[#3B82F6]'
                            : 'text-[var(--text-secondary)] hover:bg-[#0D0D0D] hover:text-[var(--text-primary)]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>

                {/* Mobile Background Mode Toggle */}
                <div className="p-5 space-y-3 border-b border-[var(--border-hairline)]">
                  <div className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-[var(--text-secondary)]">
                    BACKGROUND MODE
                  </div>
                  <div className="grid grid-cols-2 border border-[#4A4A46] bg-[#040404] p-[2px]">
                    <button
                      type="button"
                      onClick={() => onSetRain(true)}
                      aria-pressed={rainEnabled}
                      className={`inline-flex items-center justify-center gap-1.5 py-2 font-mono text-[0.6875rem] tracking-[0.08em] uppercase border-b-2 transition-colors cursor-pointer ${
                        rainEnabled
                          ? 'bg-[#1A1A18] text-[var(--text-primary)] font-semibold border-[#3B82F6]'
                          : 'bg-transparent text-[var(--text-secondary)] border-transparent'
                      }`}
                    >
                      <Terminal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>MATRIX</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSetRain(false)}
                      aria-pressed={!rainEnabled}
                      className={`inline-flex items-center justify-center gap-1.5 py-2 font-mono text-[0.6875rem] tracking-[0.08em] uppercase border-b-2 transition-colors cursor-pointer ${
                        !rainEnabled
                          ? 'bg-[#1A1A18] text-[var(--text-primary)] font-semibold border-[#3B82F6]'
                          : 'bg-transparent text-[var(--text-secondary)] border-transparent'
                      }`}
                    >
                      <Grid2x2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>GRID</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Footer */}
              <div className="px-5 py-3.5 border-t border-[var(--border-hairline)] bg-[#0A0A0A] flex items-center justify-between font-mono text-[0.625rem] tracking-[0.12em] uppercase text-[var(--text-secondary)]">
                <span>AAYAN K.C.</span>
                <span>KU // KTM</span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
