import { AnimatePresence, motion } from 'framer-motion';
import { Grid2x2, X } from 'lucide-react';
import { useEffect } from 'react';

// Shared duration keeps the auto-dismiss timer synced with the bottom countdown bar.
const AUTO_DISMISS_MS = 5000;

interface RainHintToastProps {
  visible: boolean;
  onSwitchToGrid: () => void;
  onDismiss: () => void;
}

export function RainHintToast({
  visible,
  onSwitchToGrid,
  onDismiss,
}: RainHintToastProps) {
  useEffect(() => {
    if (!visible) {return;}

    const timer = window.setTimeout(() => {
      onDismiss();
    }, AUTO_DISMISS_MS);

    return () => window.clearTimeout(timer);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm border border-[var(--border-major)] border-l-2 border-l-[#3B82F6] bg-[#080808]/95 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border-hairline)] bg-[#0C0C0C]">
            <span className="font-mono text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-[var(--text-primary)]">
              DISPLAY TIP // BACKGROUND
            </span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss tip"
              className="p-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 space-y-3.5">
            <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
              Finding the Matrix rain distracting? You can switch to a clean
              static grid anytime using the toggle in the top right corner.
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onSwitchToGrid}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)] font-mono text-[0.6875rem] font-semibold tracking-[0.08em] uppercase hover:bg-transparent hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <Grid2x2 className="w-3 h-3" aria-hidden="true" />
                <span>SWITCH TO GRID</span>
              </button>

              <button
                type="button"
                onClick={onDismiss}
                className="px-3 py-1.5 border border-[var(--border-hairline)] font-mono text-[0.6875rem] font-medium tracking-[0.08em] uppercase text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                KEEP MATRIX
              </button>
            </div>
          </div>

          {/* Subtle #3B82F6 countdown bar */}
          <div className="h-[2px] w-full bg-[var(--border-hairline)]">
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: AUTO_DISMISS_MS / 1000, ease: 'linear' }}
              className="h-full w-full origin-left bg-[#3B82F6]"
            />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
