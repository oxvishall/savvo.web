"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AndroidIcon, Button } from "@/components/ui";
import { introDelay } from "@/lib/intro";
import { site } from "@/lib/site";
import { HeroDemo } from "./HeroDemo";

const ease = [0.33, 1, 0.68, 1] as const;

/** Fades up on load, a little later for each item. */
function In({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: delay + introDelay(), ease }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Plain headline and one paragraph on the left; on the right, the Android phone on a mint panel, logging
 * payments by itself. Says what Savvo does before anyone scrolls.
 */
export function Hero() {
  return (
    <section id="top" className="bg-paper pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <In>
            <p className="text-[14px] font-semibold text-accent">
              Smart, ad-free UPI expense tracker · Android · launching soon
            </p>
          </In>
          <In delay={0.08}>
            <h1 className="mt-4 text-[42px] leading-[1.03] font-extrabold tracking-[-0.03em] text-heading sm:text-[60px] lg:text-[72px]">
              Your UPI payments, logged for you.
            </h1>
          </In>
          <In delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-ink2 sm:text-[19px] lg:mx-0">
              Savvo is a smart expense tracker that reads your bank SMS, logs every payment, sorts it into categories
              and tells you what it noticed. No ads, and your messages and payments never leave your phone.
            </p>
          </In>
          <In delay={0.24} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button href={site.releases} external className="w-full sm:w-auto">
              <AndroidIcon className="size-4" /> Get notified at launch
            </Button>
            <Button href="#how" variant="glass" className="w-full sm:w-auto">
              How it works
            </Button>
          </In>
        </div>

        <In delay={0.2} className="relative mx-auto w-full max-w-[420px]">
          <div
            className="absolute inset-x-0 top-10 bottom-[-24px] rounded-[40px] bg-mint dark:bg-mint/[0.07] dark:ring-1 dark:ring-mint/15"
            aria-hidden
          />
          <div className="relative flex justify-center">
            <HeroDemo />
          </div>
        </In>
      </div>
    </section>
  );
}
