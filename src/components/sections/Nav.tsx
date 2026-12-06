"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { GitHubIcon } from "@/components/ui";
import { site } from "@/lib/site";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
];

/** Floating nav: clear over the hero, frosted once you scroll; a thin mint line shows how far you've read. */
export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        className={`relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled || open ? "bg-white/75 shadow-[0_8px_30px_-12px_rgba(15,61,46,.25)] ring-1 ring-forest/5 backdrop-blur-xl" : ""
        }`}
        aria-label="Main"
      >
        <a href="#top" className="flex min-h-11 items-center gap-2" aria-label="Savvo home">
          <Mark size={30} />
          <span className="text-[22px] font-extrabold tracking-[-0.005em] text-forest">savvo</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-[15px] font-medium text-forest/75 transition-colors hover:bg-forest/5 hover:text-forest"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-forest px-4 text-[14px] font-semibold text-white transition-colors hover:bg-forest-2 sm:inline-flex"
          >
            <GitHubIcon className="size-4" /> Star on GitHub
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full text-forest md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3.5 w-5">
              <motion.span
                className="absolute inset-x-0 top-0 h-0.5 rounded bg-current"
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-current"
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              />
            </span>
          </button>
        </div>

        <motion.span
          className="absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-deep/70"
          style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
          aria-hidden
        />
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl bg-white/90 p-3 shadow-xl ring-1 ring-forest/5 backdrop-blur-xl md:hidden"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
                className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold text-forest active:bg-mint/40"
              >
                {l.label}
              </motion.a>
            ))}
            <a
              href={site.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-forest text-[15px] font-semibold text-white"
            >
              <GitHubIcon className="size-4" /> Star on GitHub
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
