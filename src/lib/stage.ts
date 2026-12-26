import { useSyncExternalStore } from "react";

/**
 * Phones and upright tablets, where sections hold still ("stick") while the page scrolls and play as it goes. They
 * stick with CSS, never with scripts, so the scrolling itself stays the phone's own. Off for reduced motion and for
 * screens too short to hold a scene. `device-height` rather than `height`: it doesn't change when the browser's
 * address bar comes and goes. Kept in step with the `stage:` variant in globals.css.
 */
export const STAGE =
  "(max-width: 1023.98px) and (min-device-height: 700px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)";

const subscribe = (changed: () => void) => {
  const m = matchMedia(STAGE);
  m.addEventListener("change", changed);
  return () => m.removeEventListener("change", changed);
};

/** Whether sections are playing with the scroll. False on the server and for the first paint. */
export const useStage = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(STAGE).matches,
    () => false,
  );
