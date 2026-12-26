"use client";

import { useRef, useState, type ReactNode } from "react";
import { MonthWidget, TodayWidget, type Tap } from "@/components/art/Widget";
import { Mark } from "@/components/brand/Mark";
import { Reveal } from "@/components/ui";
import { december, TODAY } from "@/lib/city";
import { gsap, type ScrollTrigger, useGSAP } from "@/lib/gsap";
import { STAGE } from "@/lib/stage";

const total = (upTo: number) => december.slice(0, upTo + 1).reduce((sum, d) => sum + d.spent, 0);

const apps: [string, string, ReactNode][] = [
  ["Savvo", "on-sky bg-sky", <Mark key="m" size={64} className="size-[62%]" />],
  [
    "Phone",
    "bg-[var(--s-near)]",
    "M6.6 3.5 9.3 8 7.5 10.2a14 14 0 0 0 6.3 6.3l2.2-1.8 4.5 2.7c-.4 2-1.9 3.6-4 3.6C9.9 21 3 14.1 3 7.5c0-2.1 1.6-3.6 3.6-4z",
  ],
  ["Messages", "bg-[var(--s-accent)] text-[#f7f2ff]", "M4 4h16v12H10l-5 4.5V16H4z"],
  [
    "Camera",
    "bg-[var(--s-deep)] text-[#f7f2ff] dark:bg-[var(--s-far)]",
    "M8.5 5h7L17 7.5h4V19H3V7.5h4zM12 9.5a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z",
  ],
];

/**
 * The home screen widget, at the size of the page and working: the eye hides the amounts and the buttons say what
 * they'd do. It's carried in and set down on a home screen as you scroll; on phones, that's the whole screen.
 */
export function HomeWidget() {
  const root = useRef<HTMLElement>(null);
  const mine = useRef(false);
  const [day, setDay] = useState(TODAY);
  const [hidden, setHidden] = useState(false);
  const [picked, setPicked] = useState<Tap | null>(null);
  const hide = () => {
    mine.current = true;
    setHidden((h) => !h);
  };

  useGSAP(
    () => {
      /** Carried in, set down, the month goes up a day at a time, then the small one joins it. */
      const setDown = (scrollTrigger: ScrollTrigger.Vars, from: number) => {
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger })
          .fromTo(
            "[data-held]",
            { y: from, rotation: -5, scale: 1.05 },
            { y: 0, rotation: 0, scale: 1, duration: 0.32, ease: "power2.out" },
            0,
          )
          .to("[data-slot]", { opacity: 0, duration: 0.04 }, 0.3)
          .fromTo(
            "[data-city] .day",
            { scaleY: 0, transformOrigin: "50% 100%" },
            { scaleY: 1, duration: 0.08, stagger: 0.009, ease: "power1.out" },
            0.32,
          )
          .fromTo("[data-apps]", { xPercent: -106 }, { xPercent: 0, duration: 0.14, ease: "power2.inOut" }, 0.7)
          .fromTo("[data-small]", { scale: 0 }, { scale: 1, duration: 0.12, ease: "back.out(1.4)" }, 0.76)
          // Runs to 1, so the times above are shares of the scroll.
          .set({}, {}, 1);
      };
      const days = (p: number) => setDay(Math.round(gsap.utils.clamp(0, 1, (p - 0.34) / 0.34) * TODAY));

      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        setDown(
          {
            trigger: root.current,
            start: "top 45%",
            end: "bottom bottom",
            scrub: 0.25,
            onUpdate: ({ progress: p }) => {
              days(p);
              // The eye closes for a moment, unless the visitor has already tried it.
              if (!mine.current) setHidden(p > 0.9 && p < 0.985);
            },
          },
          innerHeight * 0.8,
        );
        return () => setDay(TODAY);
      });
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        setDown(
          {
            trigger: "[data-screen]",
            start: "top 80%",
            end: "bottom 96%",
            scrub: 0.5,
            onUpdate: ({ progress: p }) => days(p),
          },
          260,
        );
        return () => setDay(TODAY);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="widget"
      className="scene lavender relative mt-28 overflow-hidden lg:mt-44 stage:h-[calc(100lvh+135svh)] stage:overflow-visible"
      aria-labelledby="widget-title"
    >
      <div className="stage:sticky stage:top-0 stage:h-lvh stage:overflow-clip">
        <div className="wrap grid gap-x-[7vw] gap-y-10 py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-32 stage:flex stage:h-svh stage:flex-col stage:justify-center stage:gap-y-6 stage:py-6">
          <Reveal>
            <h2 id="widget-title" className="display h2 stage:text-[clamp(32px,9vw,46px)]">
              Your month, on your home screen
            </h2>
            <p className="lead mt-5 max-w-[26em] text-[var(--s-ink2)] stage:mt-3 stage:leading-[1.45]">
              Add it from Savvo’s Settings. One tap on Food or Auto opens Quick add, and the eye hides the amount.
            </p>
          </Reveal>

          <div data-screen className="w-full max-w-[600px] lg:ml-auto">
            <div className="grid grid-cols-2 gap-[4%] gap-y-4 lg:gap-y-6">
              <div className="relative col-span-2">
                <span
                  data-slot
                  className="absolute inset-0 hidden rounded-[30px] border-2 border-dashed border-[var(--s-near)] lg:rounded-[48px] lg:motion-safe:block stage:block"
                  aria-hidden
                />
                <div data-held className="relative z-10">
                  <MonthWidget spent={total(day)} hidden={hidden} onHide={hide} picked={picked} onPick={setPicked} />
                </div>
              </div>
              <div data-small>
                <TodayWidget hidden={hidden} onHide={hide} onAdd={() => setPicked("Other")} />
              </div>
              <ul data-apps className="grid grid-cols-2 place-items-center" aria-hidden>
                {apps.map(([name, fill, icon]) => (
                  <li
                    key={name}
                    className="flex w-full flex-col items-center gap-1.5 text-[12px] font-medium lg:text-[14px]"
                  >
                    <span className={`grid aspect-square w-[62%] place-items-center rounded-[28%] ${fill}`}>
                      {typeof icon === "string" ? (
                        <svg viewBox="0 0 24 24" className="size-[52%]" fill="currentColor" fillRule="evenodd">
                          <path d={icon} />
                        </svg>
                      ) : (
                        icon
                      )}
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 text-[16px] font-medium lg:mt-7 lg:text-[17px]" aria-live="polite">
              {picked === null
                ? "Try the eye, or a button on the street."
                : picked === "Other"
                  ? "Opens Quick add. Type “120 chai” and you’re done."
                  : `Opens Quick add with ${picked} picked. You only type the amount.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
