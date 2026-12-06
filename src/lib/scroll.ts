"use client";

import type Lenis from "lenis";

/**
 * A scroll gate can take over a wheel/touch gesture before Lenis scrolls the page (e.g. the pinned steps section
 * moving one step per gesture). Return true when the gesture was handled; the gate must call preventDefault.
 */
export type ScrollGate = (deltaY: number, event: WheelEvent | TouchEvent) => boolean;

const gates = new Set<ScrollGate>();
let lenis: Lenis | null = null;

export function addScrollGate(gate: ScrollGate) {
  gates.add(gate);
  return () => {
    gates.delete(gate);
  };
}

/** Lets each gate try the gesture; true if one took it. */
export function runScrollGates(deltaY: number, event: WheelEvent | TouchEvent) {
  for (const gate of gates) if (gate(deltaY, event)) return true;
  return false;
}

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

/** Smoothly scrolls to `y` (Lenis when it's running, the browser otherwise). */
export function scrollToY(y: number, onComplete?: () => void) {
  if (lenis) {
    lenis.scrollTo(y, { duration: 0.75, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
    setTimeout(() => onComplete?.(), 600);
  }
}
