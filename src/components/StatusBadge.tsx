import type { Project } from '@/data/projects';

interface StatusBadgeProps {
  status: Project['status'];
  prefix?: string;
}

const STATUS_STYLES: Record<
  Project['status'],
  { wrapper: string; dot: string }
> = {
  ACTIVE: {
    wrapper: 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#4ADE80]',
    dot: 'bg-[#22C55E]',
  },
  COMPLETE: {
    wrapper: 'border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#60A5FA]',
    dot: 'bg-[#3B82F6]',
  },
  ARCHIVED: {
    wrapper: 'border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)]',
    dot: 'bg-[var(--text-secondary)]',
  },
};

export function StatusBadge({ status, prefix }: StatusBadgeProps) {
  const styles = STATUS_STYLES[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[0.625rem] font-medium tracking-[0.03em] uppercase ${styles.wrapper}`}
    >
      <span className={`w-1.5 h-1.5 shrink-0 ${styles.dot}`} aria-hidden="true" />
      <span>{prefix ? `${prefix}: ${status}` : status}</span>
    </span>
  );
}
