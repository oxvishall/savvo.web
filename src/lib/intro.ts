/** How long the launch screen stays before it lifts away. */
export const INTRO_MS = 1500;

/** True while this page load shows the launch screen (the head script sets data-intro="seen" on repeat loads). */
export function introPlaying() {
  return typeof document !== "undefined" && document.documentElement.dataset.intro !== "seen";
}

/** Extra delay, in seconds, for entrance animations so they play after the launch screen, not behind it. */
export function introDelay() {
  return introPlaying() ? INTRO_MS / 1000 + 0.1 : 0;
}
