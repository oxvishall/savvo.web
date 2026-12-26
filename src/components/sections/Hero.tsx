"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { CityStrip } from "@/components/art/CityStrip";
import { SunMoon } from "@/components/art/scenery";
import { ease, GetSavvo, TextLink } from "@/components/ui";
import { december, sentence, TODAY } from "@/lib/city";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { introDelay } from "@/lib/intro";
import { STAGE } from "@/lib/stage";
import { HeroDemo } from "./HeroDemo";

/** Arrives on load, a little later for each item. */
function In({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: delay + introDelay(), ease }}
    >
      {children}
    </motion.div>
  );
}

/**
 * The app's Home as a landscape: a month of spending as a city, one building a day, with the phone logging payments
 * in front of it. Point at a building and the street says what that day was; on phones, scrolling walks through them.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const city = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number | null>(null);

  const pick = (e: PointerEvent) => {
    const box = city.current!.getBoundingClientRect();
    const i = Math.floor(((e.clientX - box.left) / box.width) * december.length);
    setPicked(Math.min(december.length - 1, Math.max(0, i)));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        ScrollTrigger.create({
          trigger: city.current,
          start: "bottom bottom",
          end: "top 22%",
          onUpdate: ({ progress: p }) =>
            setPicked(p < 0.05 || p > 0.86 ? null : Math.round(((p - 0.05) / 0.81) * TODAY)),
        });
        // The words stay behind a little and make room for the phone.
        gsap.to("[data-words]", {
          y: 110,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${innerHeight * 0.75}`,
            scrub: true,
          },
        });
        return () => setPicked(null);
      });
    },
    { scope: root },
  );

  // Low at both ends of the month, high in the middle; always between the headline and the phone.
  const at = picked === null ? null : (picked + 0.5) / december.length;
  return (
    <section ref={root} id="top" className="relative overflow-hidden bg-sky text-onsky lg:h-[100svh] lg:min-h-[680px]">
      <div className="wrap relative z-20 pt-[104px] lg:pt-[clamp(108px,16.5svh,230px)]">
        <div data-words>
          <In>
            <h1 className="display text-[clamp(46px,min(6.4vw,12.4svh),114px)] max-lg:text-[clamp(40px,12.6vw,92px)]">
              Every payment,
              <br /> logged for you.
            </h1>
          </In>
          <In delay={0.1}>
            <p className="lead mt-5 max-w-[35em] text-onsky2 lg:mt-6">
              Savvo is a smart, ad-free UPI expense tracker for Android. It reads your bank SMS, logs every payment and
              sorts it into categories. Your messages and payments never leave your phone.
            </p>
          </In>
          <In delay={0.2} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-2">
            <GetSavvo />
            <TextLink href="#how">See how it works</TextLink>
          </In>
        </div>
      </div>

      <div className="relative mt-12 h-[600px] lg:static lg:mt-0 lg:h-auto">
        <div
          className="pointer-events-none absolute z-0 size-[clamp(48px,5.6vw,92px)] -translate-x-1/2 transition-[left,top] duration-500 ease-[var(--ease-out-cubic)] max-lg:!top-[var(--sun-y)] max-lg:!left-[var(--sun-x)]"
          style={{
            left: at === null ? "59.5%" : `${58 + at * 3}%`,
            top: at === null ? "24%" : `${29 - Math.sin(Math.PI * at) * 13}%`,
            // On phones it crosses behind the phone, from one side to the other.
            ["--sun-x" as string]: `${at === null ? 86 : 10 + at * 82}%`,
            ["--sun-y" as string]: `${at === null ? 6 : 12 - Math.sin(Math.PI * at) * 16}%`,
          }}
          aria-hidden
        >
          <SunMoon className="size-full" />
        </div>

        <div
          ref={city}
          className="absolute inset-x-0 bottom-14 z-10 touch-pan-y"
          onPointerMove={pick}
          onPointerDown={pick}
          onPointerLeave={() => setPicked(null)}
          aria-hidden
        >
          <CityStrip lit={picked ?? TODAY} rise className="rise-if-seen" />
        </div>

        <motion.div
          className="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 lg:right-[max(calc(var(--edge)+1vw),calc((100vw-1520px)/2+var(--edge)))] lg:left-auto lg:translate-x-0"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 + introDelay(), ease }}
        >
          <HeroDemo />
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 z-30 bg-street text-onstreet">
          <p className="wrap flex h-14 items-center justify-between gap-6 text-[15px] font-medium sm:text-[16px]">
            <span>
              {picked === null
                ? "Each building is a day. Each window is a payment."
                : sentence(december[picked], picked)}
            </span>
            <span className="hidden text-onstreet2 md:inline">A made-up December</span>
          </p>
        </div>
      </div>
    </section>
  );
}
