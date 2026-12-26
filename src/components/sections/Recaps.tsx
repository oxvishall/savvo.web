"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import bill from "@/assets/recaps/bill.webp";
import cinema from "@/assets/recaps/cinema.webp";
import november from "@/assets/recaps/november.webp";
import plate from "@/assets/recaps/plate.webp";
import train from "@/assets/recaps/train.webp";
import { Reveal } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";
import { STAGE } from "@/lib/stage";

// Straight from the app, with a made-up month in them.
const cards: { src: StaticImageData; alt: string; drop: number }[] = [
  { src: bill, alt: "A weekly recap as a shop bill", drop: 60 },
  { src: train, alt: "A weekly recap as a train ticket", drop: 150 },
  { src: november, alt: "November’s recap as a postcard", drop: 30 },
  { src: plate, alt: "A weekly recap as a plate of food", drop: 180 },
  { src: cinema, alt: "A weekly recap as a cinema ticket", drop: 90 },
];

/**
 * The recap cards, hung in a row. On wide screens they settle into line as the page scrolls; on phones they're out on a
 * washing line that scrolling pulls along, and they swing with it.
 */
export function Recaps() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-drop]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: Number(el.dataset.drop) },
            {
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 90%", scrub: 0.5 },
            },
          );
        });
      });
      mm.add(STAGE, () => {
        const row = root.current!.querySelector<HTMLElement>("[data-line]")!;
        const cards = gsap.utils.toArray<HTMLElement>("[data-drop]");
        const lean = gsap.utils.clamp(-6, 6);
        const still = () =>
          gsap.to(cards, { rotation: 0, duration: 1.5, ease: "elastic.out(1, 0.35)", overwrite: true });
        gsap.to(row, {
          x: () => root.current!.offsetWidth - row.offsetWidth,
          ease: "none",
          scrollTrigger: {
            trigger: row,
            start: "top 70%",
            end: "bottom 36%",
            scrub: 0.3,
            invalidateOnRefresh: true,
            onUpdate: (self) =>
              gsap.to(cards, {
                rotation: lean(self.getVelocity() / 260),
                duration: 0.35,
                stagger: 0.03,
                ease: "power2.out",
                overwrite: true,
                onComplete: still,
              }),
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="scene butter mt-28 overflow-hidden py-20 lg:mt-44 lg:py-32">
      <Reveal className="wrap grid items-end gap-x-[7vw] gap-y-5 lg:grid-cols-[1.7fr_1fr]">
        <h2 className="display h2">Your week, month and year, as something to share</h2>
        <p className="lead max-w-[25em] text-[var(--s-ink2)]">
          A new design each week, a postcard for every month and a film poster for the year. Amounts stay hidden unless
          you choose to show them.
        </p>
      </Reveal>
      <div
        data-line
        className="no-bar relative mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(var(--edge),calc((100vw-1520px)/2+var(--edge)))] lg:mt-16 lg:gap-5 lg:overflow-visible stage:w-max stage:snap-none stage:overflow-visible stage:pt-3.5 stage:before:absolute stage:before:inset-x-0 stage:before:top-0 stage:before:h-[2px] stage:before:bg-[var(--s-deep)]"
        tabIndex={0}
        role="group"
        aria-label="Recap cards"
      >
        {cards.map((x) => (
          <div
            key={x.alt}
            data-drop={x.drop}
            className="relative w-[62vw] max-w-[290px] origin-[50%_-14px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:flex-1 lg:shrink lg:basis-0"
          >
            <span
              className="absolute -top-[22px] left-1/2 hidden h-8 w-[9px] -translate-x-1/2 rounded-[3px] bg-[var(--s-accent)] stage:block"
              aria-hidden
            />
            <Image
              src={x.src}
              alt={x.alt}
              sizes="(min-width: 1024px) 19vw, 62vw"
              className="block w-full rounded-[14px] transition-transform duration-300 ease-[var(--ease-out-cubic)] lg:hover:-translate-y-3"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
