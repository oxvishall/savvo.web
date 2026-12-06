"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type ComponentType } from "react";
import { Phone } from "@/components/phone/Phone";
import { NoticedScreen, ParseScreen, ReviewScreen, SmsScreen } from "@/components/phone/screens";
import { Eyebrow, Reveal } from "@/components/ui";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { addScrollGate, scrollToY } from "@/lib/scroll";

const steps: { title: string; body: string; Screen: ComponentType }[] = [
  {
    title: "You pay. Your bank texts you.",
    body: "Pay with any UPI app, card or bank app, like you already do. Nothing changes about how you pay.",
    Screen: SmsScreen,
  },
  {
    title: "Savvo reads the SMS.",
    body: "Only messages from banks, never personal chats. It pulls out the amount, who you paid, the account and whether money went out or came in.",
    Screen: ParseScreen,
  },
  {
    title: "Sorted, logged, done.",
    body: "Each payment lands in a category. Tap to confirm, or correct it once and Savvo learns that payee for good.",
    Screen: ReviewScreen,
  },
  {
    title: "Savvo tells you what it noticed.",
    body: "Calm, friendly nudges: spending that's creeping up, budgets on track, small habits that quietly add up.",
    Screen: NoticedScreen,
  },
];

/**
 * Four steps from payment to insight. On wide screens the section pins and each scroll gesture moves exactly
 * one step (GSAP ScrollTrigger + a scroll gate); on phones the steps stack, each with its own screen.
 */
export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false); // reduced motion: every step shown in full

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // One viewport of scroll per step; each wheel gesture moves exactly one step.
        const n = steps.length;
        const vh = () => window.innerHeight;
        const st = ScrollTrigger.create({
          trigger: pin.current,
          start: "top top",
          end: () => `+=${vh() * n}`,
          pin: true,
          onUpdate: (self) => {
            setActive(Math.min(n - 1, Math.floor(self.progress * n)));
            gsap.set(rail.current, { scaleY: self.progress });
          },
        });

        let busy = false;
        let done = false;
        let quiet: ReturnType<typeof setTimeout> | undefined;
        // Stay locked until the move has finished and the trackpad's momentum has died down.
        const settle = () => {
          clearTimeout(quiet);
          quiet = setTimeout(() => {
            if (done) busy = false;
          }, 220);
        };
        const removeGate = addScrollGate((dy, event) => {
          const y = window.scrollY;
          if (y < st.start - 2 || y > st.end - 2 || Math.abs(dy) < 1) return false;
          if (busy) {
            event.preventDefault();
            settle();
            return true;
          }
          const current = Math.min(n - 1, Math.max(0, Math.floor((y - st.start) / vh())));
          const target = current + (dy > 0 ? 1 : -1);
          if (target < 0 || target > n - 1) return false; // leave the section normally
          event.preventDefault();
          busy = true;
          done = false;
          scrollToY(st.start + (target + 0.5) * vh(), () => {
            done = true;
            settle();
          });
          return true;
        });
        return () => {
          removeGate();
          clearTimeout(quiet);
          st.kill();
        };
      });
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: reduce)", () => {
        // No pinning: every step shown in full.
        setStill(true);
        return () => setStill(false);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how" className="relative bg-paper">
      <div className="mx-auto max-w-6xl px-5 pt-24 lg:pt-28">
        <Reveal className="max-w-2xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-3 text-[36px] leading-[1.05] font-extrabold tracking-[-0.025em] text-forest sm:text-[52px]">
            From payment to insight, without typing a thing.
          </h2>
        </Reveal>
      </div>

      {/* Wide screens: pinned story. */}
      <div ref={pin} className="hidden h-[100svh] items-center lg:flex">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-16 px-5">
          <div className="relative pl-10">
            <div className="absolute top-2 bottom-2 left-3 w-[3px] rounded-full bg-forest/10">
              <div ref={rail} className="h-full w-full origin-top scale-y-0 rounded-full bg-deep" />
            </div>
            <ol className="space-y-9">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`relative transition-all duration-500 ${still || i === active ? "opacity-100" : "opacity-35"}`}
                >
                  <span
                    className={`absolute top-1 -left-[37px] grid size-[22px] place-items-center rounded-full text-[11px] font-bold transition-colors duration-500 ${
                      i <= active ? "bg-deep text-white" : "bg-white text-forest/50 ring-2 ring-forest/10"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-[26px] leading-tight font-bold tracking-[-0.015em] text-forest">{s.title}</h3>
                  <p
                    className={`mt-2 max-w-md text-[16.5px] leading-relaxed text-ink2 transition-[max-height,opacity] duration-500 ${
                      still || i === active ? "max-h-40 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                    }`}
                  >
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative">
            <div className="absolute -inset-16 -z-10 rounded-full bg-mint/50 blur-3xl" aria-hidden />
            <Phone>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                >
                  {(() => {
                    const S = steps[active].Screen;
                    return <S />;
                  })()}
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>
        </div>
      </div>

      {/* Phones: stacked steps. */}
      <ol className="mx-auto max-w-xl space-y-16 px-5 pt-12 pb-24 lg:hidden">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Reveal>
              <span className="grid size-8 place-items-center rounded-full bg-deep text-[13px] font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 text-[26px] leading-tight font-bold tracking-[-0.015em] text-forest">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink2">{s.body}</p>
            </Reveal>
            <Reveal delay={0.1} className="relative mx-auto mt-6 h-[418px] w-[205px]">
              <Phone className="absolute top-0 left-0 origin-top-left scale-[.64]">
                <s.Screen />
              </Phone>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
