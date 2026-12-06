"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { Wordmark } from "@/components/brand/Wordmark";
import { site } from "@/lib/site";
import { INTRO_MS, introPlaying } from "@/lib/intro";

const ease = [0.33, 1, 0.68, 1] as const;

/**
 * The launch screen, like the app's: the logo dips and rises, the wordmark and tagline come in, then it lifts
 * away. Once per visit (the head script marks repeat loads), shorter for reduced motion. Server-rendered so it
 * covers the page from the first paint; a CSS fallback hides it if scripts never run.
 */
export function IntroLoader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Repeat loads: CSS already hides it ([data-intro="seen"]).
    if (!introPlaying()) return;
    try {
      sessionStorage.setItem("intro", "seen");
    } catch {}
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const id = setTimeout(() => setShow(false), reduce ? 500 : INTRO_MS);
    return () => {
      clearTimeout(id);
      root.style.overflow = "";
    };
  }, [reduce]);

  const finished = () => {
    document.documentElement.style.overflow = "";
    document.documentElement.dataset.intro = "seen";
  };

  return (
    <AnimatePresence onExitComplete={finished}>
      {show && (
        <motion.div
          className="intro fixed inset-0 z-[100] grid place-items-center bg-mint dark:bg-paper"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          aria-hidden
        >
          <motion.div
            className="flex flex-col items-center"
            exit={{ scale: 1.06, y: -12 }}
            transition={{ duration: 0.45, ease }}
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <Mark size={104} animate />
            </motion.div>
            <motion.div
              className="mt-6"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease }}
            >
              <Wordmark size={40} />
            </motion.div>
            <motion.p
              className="mt-3 text-[16px] font-medium text-forest/75 dark:text-ink2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease }}
            >
              {site.tagline}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
