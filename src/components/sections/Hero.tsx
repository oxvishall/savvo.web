"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AndroidIcon, Button } from "@/components/ui";
import { site } from "@/lib/site";
import { HeroDemo } from "./HeroDemo";

const ease = [0.33, 1, 0.68, 1] as const;

/** Each word rises out of a mask, one after another. */
function Words({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.08, ease }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const points = ["Logs itself from bank SMS", "No account, no servers", "Free & open source"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="grain relative overflow-hidden bg-[radial-gradient(1200px_800px_at_70%_35%,#d6f3e6_0%,#a8e6cf_55%,#8fd9bd_100%)] pt-28 pb-10 sm:pt-32 lg:min-h-[100svh] lg:pt-36"
    >
      {/* Slow drifting light. */}
      <motion.div
        className="absolute -top-40 -left-40 size-[620px] rounded-full bg-surface/40 blur-2xl"
        animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="absolute -right-48 -bottom-60 size-[720px] rounded-full bg-butter/60 blur-2xl"
        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <motion.div style={{ y: textY, opacity: fade }} className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-surface/65 py-1.5 pr-4 pl-2 text-[13px] font-semibold text-heading ring-1 ring-line backdrop-blur"
          >
            <span className="relative grid size-5 place-items-center rounded-full bg-btn text-btn-fg">
              <AndroidIcon className="size-3" />
            </span>
            Launching soon on Android
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-deep opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-deep" />
            </span>
          </motion.div>

          <h1 className="mt-6 text-[44px] leading-[1.02] font-extrabold tracking-[-0.03em] text-heading sm:text-[64px] lg:text-[80px]">
            <Words text="Get savvy" delay={0.1} />
            <br />
            <Words text="with your money" delay={0.3} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-heading/80 sm:text-[19px] lg:mx-0"
          >
            <strong className="font-semibold text-heading">Savvo is a UPI expense tracker that fills itself in.</strong>{" "}
            It reads your bank SMS, logs every payment, sorts it into categories and tells you what it noticed. You
            just glance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button href={site.releases} external className="w-full sm:w-auto">
              <AndroidIcon className="size-4" /> Get notified at launch
            </Button>
            <Button href="#how" variant="glass" className="w-full sm:w-auto">
              See how it works ↓
            </Button>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1 } } }}
            className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[14px] font-medium text-heading/75 lg:justify-start"
          >
            {points.map((p) => (
              <motion.li
                key={p}
                variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-1.5"
              >
                <svg viewBox="0 0 16 16" className="size-4 text-accent" fill="currentColor" aria-hidden>
                  <path d="M6.4 11.2 3.2 8l1.1-1.1 2.1 2.1 5.3-5.3L12.8 4.8z" />
                </svg>
                {p}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div style={{ y: phoneY }} className="mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
          >
            <HeroDemo />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
