"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { runScrollGates, setLenis } from "@/lib/scroll";

/**
 * Smooth, inertial scrolling (Lenis) driven by GSAP's ticker, so pinned ScrollTrigger scenes never lag behind
 * the page. Scroll gates (see lib/scroll.ts) can take over a gesture first. Off for prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: false,
      anchors: { offset: -72 },
      lerp: 0.11,
      // Returning false hands the gesture to a gate instead of scrolling.
      virtualScroll: ({ deltaY, event }) => !runScrollGates(deltaY, event),
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
