import { Crosshair } from '@/components/Crosshair';
import { KineticTextReveal } from '@/components/ui/kinetic-text-reveal';

export function AxisDivider() {
  return (
    <div
      className="relative flex justify-between items-center px-5 sm:px-7 py-2.5 border-b-2 border-[var(--border-major)] bg-[#080808]/80"
      role="separator"
      aria-label="Section Divider"
    >
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />
      <span className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-[var(--text-secondary)]">
        <KineticTextReveal
          text="AXIS X // 100%"
          splitBy="characters"
          direction="up"
          distance={8}
          stagger={0.018}
          delay={0.75}
          blur={false}
          maskClassName="pb-0"
        />
      </span>
      <span className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-[var(--text-secondary)]">
        <KineticTextReveal
          text="GRID REF: 01"
          splitBy="characters"
          direction="up"
          distance={8}
          stagger={0.018}
          delay={0.85}
          blur={false}
          maskClassName="pb-0"
        />
      </span>
    </div>
  );
}
