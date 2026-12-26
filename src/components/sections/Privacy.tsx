"use client";

import { useRef } from "react";
import { CityStrip } from "@/components/art/CityStrip";
import { SunMoon } from "@/components/art/scenery";
import { Reveal } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";

const statement =
  "Your money stays on your phone. There’s no account and nothing to sign up for. Savvo reads messages from banks, never from people.";

const promises: [string, string][] = [
  ["Nothing is uploaded", "Your payments live in a database on your phone. There is no server holding a copy."],
  [
    "Only bank messages",
    "Savvo reads business senders, like VM-HDFCBK. Alerts come from a fixed list of payment apps.",
  ],
  [
    "No silent backups",
    "Android’s cloud backup is switched off for Savvo, so your history isn’t copied anywhere behind your back.",
  ],
  ["You decide", "Savvo never adds a payment it guessed. It asks and waits, and every permission can be turned off."],
];

/** Night over the same city, always dark: the promises are what lets you sleep. */
export function Privacy() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: "[data-statement]", start: "top 78%", end: "bottom 48%", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-moon]",
          { y: 160 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 45%", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="privacy" data-theme="dark" className="relative overflow-hidden bg-sky text-onsky">
      <div className="wrap relative pt-24 lg:pt-40">
        <span data-moon className="absolute top-10 right-[var(--edge)] size-14 lg:top-28 lg:size-[96px]" aria-hidden>
          <SunMoon className="size-full" />
        </span>
        <h2 className="sr-only">Privacy</h2>
        <p data-statement className="display max-w-[17em] pt-16 text-[clamp(33px,4.7vw,74px)] leading-[1.1] lg:pt-0">
          {statement.split(" ").map((w, i) => (
            <span key={i} data-word>
              {w}{" "}
            </span>
          ))}
        </p>

        <dl className="mt-16 grid border-t border-onsky/20 sm:grid-cols-2 sm:gap-x-[5vw] lg:mt-24 lg:grid-cols-4 lg:gap-x-[3vw]">
          {promises.map(([title, body]) => (
            <div key={title} data-row className="border-b border-onsky/20 py-6 lg:border-b-0 lg:py-8">
              <dt className="display text-[25px] leading-[1.2]">{title}</dt>
              <dd className="mt-2 text-[17px] leading-[1.5] text-onsky2">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Reveal y={0} className="mt-20 lg:mt-24">
        <CityStrip lit={null} />
      </Reveal>
      <div className="bg-street">
        <p className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-1 py-4 text-[16px] font-medium text-onstreet">
          <span>Open source under the {site.license} license, with every rule for reading SMS in the open.</span>
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            Read the code
          </a>
        </p>
      </div>
    </section>
  );
}
