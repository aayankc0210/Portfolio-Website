interface CrosshairProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const POSITION_CLASSES: Record<CrosshairProps['position'], string> = {
  'top-left': '-top-[6px] -left-[5px]',
  'top-right': '-top-[6px] -right-[5px]',
  'bottom-left': '-bottom-[6px] -left-[5px]',
  'bottom-right': '-bottom-[6px] -right-[5px]',
};

export function Crosshair({ position }: CrosshairProps) {
  return (
    <span
      aria-hidden="true"
      className={`hidden md:inline pointer-events-none select-none absolute z-20 font-mono text-[11px] leading-none text-[#5E5E58] ${POSITION_CLASSES[position]}`}
    >
      +
    </span>
  );
}
