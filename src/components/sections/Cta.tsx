"use client";

import { useRef } from "react";
import { CityStrip } from "@/components/art/CityStrip";
import { Mark } from "@/components/brand/Mark";
import { GetSavvo, Reveal, TextLink } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";

/** Morning again: the logo comes up over the city as you reach the end of the page, which stands on the footer. */
export function Cta() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-sun]",
          { y: "115%" },
          {
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 96%", scrub: 0.4 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="on-sky relative overflow-hidden bg-sky pt-24 text-onsky lg:pt-32">
      <Reveal className="wrap flex flex-col items-center text-center">
        <h2 className="display text-[clamp(46px,7.4vw,124px)]">{site.tagline}</h2>
        <p className="lead mt-6 max-w-[30em] text-onsky2">
          {site.launched
            ? "Free on Android. No ads and no account."
            : "Free on Android, with no ads and no account. Watch the repo on GitHub and you’ll know the day it’s out."}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <GetSavvo />
          <TextLink href={site.repo}>See it on GitHub</TextLink>
        </div>
      </Reveal>
      <div className="relative mt-14 lg:mt-10">
        <div data-sun className="mx-auto w-[clamp(120px,14vw,220px)]" aria-hidden>
          <Mark size={220} className="h-auto w-full" />
        </div>
        <CityStrip className="relative -mt-9 lg:-mt-16" />
      </div>
    </section>
  );
}
