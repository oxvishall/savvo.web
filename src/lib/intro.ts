/** When the loading screen starts to leave, and when it's gone, in ms. */
export const INTRO_LEAVE_MS = 1750;
export const INTRO_GONE_MS = 2350;

/**
 * True while this page load shows the loading screen. The head script sets data-intro="seen" on repeat loads;
 * the loading screen sets "done" when it leaves.
 */
export function introPlaying() {
  return typeof document !== "undefined" && !document.documentElement.dataset.intro;
}

/** Extra delay, in seconds, so the hero's words arrive as the loading screen leaves, not behind it. */
export function introDelay() {
  return introPlaying() ? INTRO_LEAVE_MS / 1000 + 0.1 : 0;
}
