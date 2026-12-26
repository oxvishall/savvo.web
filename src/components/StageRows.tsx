"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { STAGE } from "@/lib/stage";

/** On phones, rows of a list (`data-row`) come up one by one as they're reached. Draws nothing itself. */
export function StageRows() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(STAGE, () => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) =>
        gsap.from(row.children, {
          y: 34,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 90%", once: true },
        }),
      );
    });
  });
  return null;
}
