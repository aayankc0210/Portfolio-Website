// Tracks whether the initial cold-boot entrance animation has already played this session,
// so navigating back to `/` uses snappy route-switch delays instead of replaying the full boot stagger.
let hasCompletedInitialBoot = false;

export function isInitialBoot(): boolean {
  return !hasCompletedInitialBoot;
}

export function markInitialBootComplete(): void {
  hasCompletedInitialBoot = true;
}
