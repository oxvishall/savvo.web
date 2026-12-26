"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type ComponentType, type ReactNode } from "react";
import { Building, Cloud, Shop } from "@/components/art/scenery";
import { CategoryIcon } from "@/components/phone/icons";
import { ease, Reveal, RupeeFigure } from "@/components/ui";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { STAGE } from "@/lib/stage";

const come = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease },
});

/** One step's picture: a flat colour with a street along the bottom, and what the step is about above it. */
function Scene({
  hue,
  street,
  skyline,
  children,
}: {
  hue: string;
  street: ReactNode;
  skyline?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={`scene ${hue} absolute inset-0 flex flex-col`}>
      <div className="flex flex-1 flex-col justify-center px-[max(24px,9%)] pt-8 lg:pt-16">{children}</div>
      {skyline}
      <div className="flex h-12 shrink-0 items-center bg-[var(--s-deep)] px-[max(24px,9%)] text-[15px] font-medium text-[#fffbea] lg:h-14 lg:text-[16px] stage:h-[calc(52px+var(--bar))] stage:pb-[var(--bar)]">
        {street}
      </div>
    </div>
  );
}

const Mark = ({ children, i }: { children: ReactNode; i: number }) => (
  <motion.mark
    className="rounded-[4px] px-1 whitespace-nowrap text-inherit"
    initial={{ backgroundColor: "rgba(230,196,82,0)" }}
    whileInView={{ backgroundColor: "rgba(230,196,82,1)" }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay: 0.35 + i * 0.22 }}
  >
    {children}
  </motion.mark>
);

function Bubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[24px] rounded-bl-[5px] bg-[var(--s-light)] font-medium text-[var(--s-deep)] ${className}`}
    >
      {children}
    </div>
  );
}

function Message() {
  return (
    <Scene
      hue="lavender"
      street="VM-HDFCBK, just now"
      skyline={
        <svg viewBox="0 0 640 130" className="block w-full" aria-hidden>
          {[40, 74, 58, 104, 66, 90, 48, 118, 82, 60, 96, 52].map((h, i) => (
            <Building key={i} x={i * 53.5} g={130} w={51} h={h} />
          ))}
        </svg>
      }
    >
      <motion.div {...come(0.15)}>
        <Bubble className="px-7 py-6 text-[clamp(19px,1.9vw,30px)] leading-[1.36]">
          Rs.250.00 debited from a/c XX4821 to VPA swiggy.food@axis on{" "}
          <span className="whitespace-nowrap">26-12-26</span>. UPI Ref 634218875120.
        </Bubble>
      </motion.div>
    </Scene>
  );
}

function Read() {
  const found = [
    ["Amount", "₹250"],
    ["Paid to", "Swiggy"],
    ["From", "HDFC Bank, ending 4821"],
    ["Direction", "Money out"],
  ];
  return (
    <Scene hue="butter" street="Read on your phone, and it stays there">
      <Bubble className="px-6 py-5 text-[clamp(16px,1.4vw,21px)] leading-[1.55]">
        <Mark i={0}>Rs.250.00</Mark> <Mark i={3}>debited</Mark> from <Mark i={2}>a/c XX4821</Mark> to VPA{" "}
        <Mark i={1}>swiggy.food@axis</Mark> on 26-12-26. UPI Ref 634218875120.
      </Bubble>
      <dl className="mt-6 border-t border-[var(--s-near)] lg:mt-9">
        {found.map(([k, v], i) => (
          <motion.div
            key={k}
            {...come(0.5 + i * 0.22)}
            className="flex items-baseline justify-between gap-6 border-b border-[var(--s-near)] py-2.5 lg:py-3.5"
          >
            <dt className="text-[16px] text-[var(--s-ink2)] lg:text-[18px]">{k}</dt>
            <dd className="text-right text-[17px] font-semibold lg:text-[20px]">{v}</dd>
          </motion.div>
        ))}
      </dl>
    </Scene>
  );
}

function Sorted() {
  return (
    <Scene
      hue="peach"
      street="Swiggy is Food from now on"
      skyline={
        <svg viewBox="0 0 640 170" className="block w-full" aria-hidden>
          <Cloud x={520} y={6} s={1.1} />
          <Shop cx={92} g={170} s={0.8} sells="groceries" on={false} />
          <Shop cx={280} g={170} s={1.2} sells="food" />
          <Shop cx={458} g={170} s={0.8} sells="travel" on={false} />
          <Shop cx={590} g={170} s={0.7} sells="shopping" on={false} />
        </svg>
      }
    >
      <motion.div {...come(0.15)} className="flex items-end justify-between gap-6">
        <div>
          <p className="display text-[clamp(28px,2.8vw,44px)]">Swiggy</p>
          <p className="mt-1.5 flex items-center gap-2 text-[17px] font-medium text-[var(--s-ink2)] lg:text-[19px]">
            <CategoryIcon name="food" className="size-5 text-[var(--s-accent)]" /> Food, 8:42 PM
          </p>
        </div>
        <RupeeFigure value={250} className="text-[clamp(54px,6vw,96px)]" />
      </motion.div>
    </Scene>
  );
}

function Noticed() {
  return (
    <Scene
      hue="mint"
      street={
        <span className="flex w-full justify-around text-center">
          <span>By 26 Nov ₹8,700</span>
          <span className="text-[#ffe9a0]">Now ₹3,393</span>
        </span>
      }
      skyline={
        <svg viewBox="0 0 640 230" className="block w-full" aria-hidden>
          <Cloud x={410} y={14} s={1.3} />
          <Shop cx={176} g={230} s={1.62} sells="food" />
          <Shop cx={474} g={230} s={1.01} sells="food" />
        </svg>
      }
    >
      <motion.div {...come(0.15)}>
        <p className="display text-[clamp(30px,3.2vw,52px)]">Food is down 61%</p>
        <p className="lead mt-3 max-w-[30em] text-[var(--s-ink2)]">
          ₹5,307 less than by this time in November. Whatever you changed, it is working.
        </p>
      </motion.div>
    </Scene>
  );
}

const steps: { title: string; body: string; Picture: ComponentType }[] = [
  {
    title: "You pay, your bank texts you",
    body: "Pay with any UPI app or card, the way you already do.",
    Picture: Message,
  },
  {
    title: "Savvo reads the message",
    body: "Only messages from banks, never personal chats. It finds the amount, who you paid and the account.",
    Picture: Read,
  },
  {
    title: "It’s sorted for you",
    body: "Each payment lands in a category. Correct it once and Savvo remembers that payee.",
    Picture: Sorted,
  },
  {
    title: "You hear what matters",
    body: "Spending that’s creeping up, a budget on track, small habits that add up.",
    Picture: Noticed,
  },
];

/**
 * Four steps from payment to insight. On wide screens the section pins and scrolling walks through the steps while
 * the right half of the page changes; on phones each step fills the screen and the next one slides up over it.
 */
export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const lines = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [back, setBack] = useState(false);
  const [still, setStill] = useState(false); // reduced motion: steps stacked, nothing pinned

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: pin.current,
          start: "top top",
          end: () => `+=${window.innerHeight * steps.length * 0.85}`,
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const at = self.progress * steps.length;
            setBack(self.direction < 0);
            setActive(Math.min(steps.length - 1, Math.floor(at)));
            lines.current.forEach((el, i) => gsap.set(el, { scaleX: Math.min(1, Math.max(0, at - i)) }));
          },
        });
        return () => st.kill();
      });
      mm.add(STAGE, () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-step]");
        panels.forEach((panel, i) => {
          gsap.from(panel.querySelector("[data-now]"), {
            scaleX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 55%",
              end: "top top",
              scrub: true,
            },
          });
          // The one being covered sinks back and dims.
          const next = panels[i + 1];
          if (!next) return;
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                end: "top top",
                scrub: true,
              },
            })
            .to(panel.querySelector("[data-inner]"), { y: -90 }, 0)
            .to(panel.querySelector("[data-shade]"), { opacity: 0.32 }, 0);
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        setStill(true);
        return () => setStill(false);
      });
    },
    { scope: root },
  );

  const Picture = steps[active].Picture;
  return (
    <section ref={root} id="how" className="bg-page">
      <div ref={pin} className={`hidden h-[100svh] grid-cols-2 ${still ? "" : "lg:grid"}`}>
        <div className="flex flex-col justify-center pr-[5vw] pl-[max(var(--edge),calc((100vw-1520px)/2+var(--edge)))]">
          <h2 className="display h2">How it works</h2>
          <ol className="mt-[5svh] border-t border-rule">
            {steps.map((s, i) => (
              <li key={s.title} className="relative border-b border-rule py-[2.3svh]">
                <div className={`transition-opacity duration-300 ${i === active ? "" : "opacity-45"}`}>
                  <h3 className="display h3">{s.title}</h3>
                  <p className="mt-1.5 max-w-[34em] text-[17px] leading-normal text-ink2">{s.body}</p>
                </div>
                <span
                  ref={(el) => {
                    lines.current[i] = el;
                  }}
                  className="absolute inset-x-0 -bottom-px h-[2px] origin-left scale-x-0 bg-deep"
                  aria-hidden
                />
              </li>
            ))}
          </ol>
        </div>
        <div className="relative overflow-hidden" aria-hidden>
          <AnimatePresence initial={false} custom={back}>
            <motion.div
              key={active}
              className="absolute inset-0"
              custom={back}
              variants={{
                from: (b: boolean) => ({ y: b ? "-100%" : "100%", zIndex: 1 }),
                here: { y: 0, zIndex: 1 },
                gone: (b: boolean) => ({ y: b ? "18%" : "-18%", zIndex: 0 }),
              }}
              initial="from"
              animate="here"
              exit="gone"
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Picture />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className={`pt-20 ${still ? "" : "lg:hidden"}`}>
        <h2 className="wrap display h2">How it works</h2>
        {/* The space after each step is how long it stays before the next comes up. */}
        <ol className="mt-10 stage:after:block stage:after:h-[35svh] stage:after:content-['']">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-step
              className="relative bg-page pb-14 last:pb-0 lg:pb-0 stage:sticky stage:top-0 stage:mb-[35svh] stage:h-lvh stage:overflow-clip stage:pb-0 stage:last:mb-0 stage:[&:not(:first-child)]:rounded-t-[26px]"
            >
              <div data-inner className="lg:grid lg:grid-cols-2 lg:items-center stage:flex stage:h-full stage:flex-col">
                <div className="wrap hidden shrink-0 gap-1.5 pt-11 stage:flex" aria-hidden>
                  {steps.map((x, n) => (
                    <span key={x.title} className="h-[3px] flex-1 bg-rule">
                      {n <= i && (
                        <span data-now={n === i ? "" : undefined} className="block h-full origin-left bg-deep" />
                      )}
                    </span>
                  ))}
                </div>
                <Reveal className="wrap shrink-0 pb-7 lg:pb-0 stage:pt-6">
                  <h3 className="display h3 stage:text-[clamp(28px,8vw,40px)]">{s.title}</h3>
                  <p className="mt-2 max-w-[34em] text-[17px] leading-normal text-ink2">{s.body}</p>
                </Reveal>
                <div className="relative h-[430px] overflow-hidden stage:h-auto stage:min-h-0 stage:flex-1" aria-hidden>
                  <s.Picture />
                </div>
              </div>
              <span
                data-shade
                className="pointer-events-none absolute inset-0 hidden bg-black opacity-0 stage:block"
                aria-hidden
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
