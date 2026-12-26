"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ease } from "@/components/ui";
import { site } from "@/lib/site";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "Questions" },
  { href: "/guides", label: "Guides" },
];

/** The header: part of the sky over the hero, a ruled strip after it. Out of the way going down, back going up. */
export function Nav() {
  const { scrollY } = useScroll();
  // On other pages (privacy, terms…) section links go back to the home page.
  const home = usePathname() === "/";
  const to = (href: string) => (href.startsWith("#") && !home ? `/${href}` : href);
  const [away, setAway] = useState(false);
  const [onSky, setOnSky] = useState(home);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const before = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - before) > 2) setAway(y > before && y > 160);
    const hero = document.getElementById("top")?.offsetHeight ?? 0;
    setOnSky(home && y < hero - 72);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-300 ease-[var(--ease-out-cubic)] ${
          away && !open ? "-translate-y-full" : ""
        } ${open || onSky ? "on-sky bg-sky text-onsky" : "border-b border-rule bg-page"}`}
      >
        <nav className="wrap flex h-[68px] items-center justify-between" aria-label="Main">
          <a href={home ? "#top" : "/"} className="flex min-h-11 items-center gap-2.5" aria-label="Savvo home">
            <span id="nav-mark" className="block size-8">
              <Mark size={32} />
            </span>
            <span className="font-display text-[27px] leading-none tracking-[-0.01em]">savvo</span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={to(l.href)}
                  className="inline-flex min-h-11 items-center text-[16px] font-medium decoration-1 underline-offset-[6px] hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={site.launched ? site.playUrl : site.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 hidden min-h-11 items-center text-[16px] font-semibold underline decoration-1 underline-offset-[6px] hover:decoration-2 sm:inline-flex"
            >
              {site.launched ? "Get the app" : "GitHub"}
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="-mr-2.5 grid size-11 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-[9px] w-6">
                <motion.span
                  className="absolute inset-x-0 top-0 h-[1.5px] bg-current"
                  animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                />
                <motion.span
                  className="absolute inset-x-0 bottom-0 h-[1.5px] bg-current"
                  animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-sky pt-[84px] text-onsky lg:hidden"
            data-lenis-prevent
          >
            <ul className="wrap">
              {[
                ...links,
                { href: site.launched ? site.playUrl : site.repo, label: site.launched ? "Get the app" : "GitHub" },
              ].map((l) => (
                <li key={l.href} className="border-b border-onsky/20">
                  <a
                    href={to(l.href)}
                    onClick={() => setOpen(false)}
                    className="display flex min-h-[72px] items-center text-[34px]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
