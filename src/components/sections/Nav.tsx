"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GitHubIcon } from "@/components/ui";
import { site } from "@/lib/site";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
];

/** Floating nav: clear over the hero, solid once you scroll. */
export function Nav() {
  const { scrollY } = useScroll();
  // On other pages (privacy, terms…) section links go back to the home page.
  const base = usePathname() === "/" ? "" : "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        className={`relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled || open ? "bg-surface/90 shadow-sm ring-1 ring-line backdrop-blur" : ""
        }`}
        aria-label="Main"
      >
        <a href={base ? "/" : "#top"} className="flex min-h-11 items-center gap-2" aria-label="Savvo home">
          <Mark size={30} />
          <span className="text-[22px] font-extrabold tracking-[-0.005em] text-heading">savvo</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={base + l.href}
                className="rounded-full px-4 py-2 text-[15px] font-medium text-heading/75 transition-colors hover:bg-line hover:text-heading"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-btn px-4 text-[14px] font-semibold text-btn-fg transition-colors hover:bg-btn-hover sm:inline-flex"
          >
            <GitHubIcon className="size-4" /> Star on GitHub
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full text-heading md:hidden"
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

      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl bg-surface/90 p-3 shadow-xl ring-1 ring-line backdrop-blur-xl md:hidden"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={base + l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
                className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold text-heading active:bg-mint/40"
              >
                {l.label}
              </motion.a>
            ))}
            <a
              href={site.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-btn text-[15px] font-semibold text-btn-fg"
            >
              <GitHubIcon className="size-4" /> Star on GitHub
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
