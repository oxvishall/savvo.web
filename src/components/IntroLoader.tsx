"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { CityStrip } from "@/components/art/CityStrip";
import { ease } from "@/components/ui";
import { INTRO_GONE_MS, INTRO_LEAVE_MS, introPlaying } from "@/lib/intro";
import { site } from "@/lib/site";

/**
 * The loading screen, like the app's: the month rises as a skyline and the logo comes up behind it like the sun.
 * Its city stands exactly where the hero's does, so when it fades only the words leave, and the logo settles in the
 * corner. Once per visit (the head script marks repeat loads), a tap skips it. Server-rendered, so it covers the
 * page from the first paint; a CSS fallback hides it if scripts never run.
 */
export function IntroLoader() {
  const home = usePathname() === "/";
  const [show, setShow] = useState(true);
  const [corner, setCorner] = useState<{ x: number; y: number; scale: number } | null>(null);

  useEffect(() => {
    if (!introPlaying()) return;
    const root = document.documentElement;
    try {
      sessionStorage.setItem("intro", "seen");
    } catch {}
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leave = () => {
      const from = document.getElementById("intro-mark")?.getBoundingClientRect();
      const to = document.getElementById("nav-mark")?.getBoundingClientRect();
      if (from && to && !still)
        setCorner({
          x: to.left + to.width / 2 - (from.left + from.width / 2),
          y: to.top + to.height / 2 - (from.top + from.height / 2),
          scale: to.width / from.width,
        });
      setShow(false);
      root.style.overflow = "";
    };
    root.style.overflow = "hidden";
    const id = setTimeout(leave, still ? 600 : INTRO_LEAVE_MS);
    const gone = setTimeout(() => (root.dataset.intro = "done"), INTRO_GONE_MS);
    return () => {
      clearTimeout(id);
      clearTimeout(gone);
      root.style.overflow = "";
    };
  }, []);

  if (!home) return null;
  const leaving = !show;
  return (
    <div className={`intro on-sky fixed inset-0 z-[100] ${leaving ? "pointer-events-none" : ""}`} aria-hidden>
      <AnimatePresence>
        {show && (
          <motion.div
            key="picture"
            className="absolute inset-0 bg-sky text-onsky"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            onClick={() => setShow(false)}
          >
            <motion.p
              className="display absolute inset-x-0 top-[17svh] text-center text-[clamp(64px,10vw,150px)]"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75, ease }}
            >
              savvo
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        id="intro-mark"
        className="absolute bottom-[calc(56px+150px)] left-1/2 -ml-[56px] size-[112px] sm:bottom-[calc(56px+min(19vw,30svh))]"
        initial={{ y: 460 }}
        animate={leaving ? (corner ? { ...corner } : { opacity: 0 }) : { y: 0 }}
        transition={leaving ? { duration: 0.6, ease: [0.5, 0, 0.2, 1] } : { duration: 1.15, delay: 0.25, ease }}
      >
        <Mark size={112} />
      </motion.div>
      <AnimatePresence>
        {show && (
          <motion.div
            key="ground"
            className="pointer-events-none absolute inset-x-0 bottom-0"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <CityStrip rise />
            <div className="grid h-14 place-items-center bg-street text-[16px] font-medium text-onstreet">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.95 }}
              >
                {site.tagline}
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
