"use client";

import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { STAGE } from "@/lib/stage";

// Kept in step with the app: SMS formats with tests in sms_parser_test.dart, and payment_apps.dart.
const banks = ["HDFC Bank", "SBI", "ICICI Bank", "Axis Bank", "SBI Card", "Paytm", "and many other banks"];
const apps = [
  "Google Pay",
  "PhonePe",
  "Paytm",
  "BHIM",
  "Amazon Pay",
  "CRED",
  "MobiKwik",
  "Freecharge",
  "super.money",
  "Navi",
  "HDFC Bank",
  "YONO SBI",
  "BHIM SBI Pay",
  "iMobile",
  "Axis Mobile",
  "Kotak",
];

/** One endless line of names, a little building between each two; repeated once so the loop has no seam. */
function Strip({
  items,
  label,
  reverse = false,
  seconds,
}: {
  items: string[];
  label: string;
  reverse?: boolean;
  seconds: number;
}) {
  return (
    <div className="marquee-wrap overflow-hidden border-b border-rule py-5 lg:py-7">
      <div data-drift={reverse ? 1 : -1}>
        <ul
          className={`marquee flex w-max items-center ${reverse ? "marquee-reverse" : ""}`}
          style={{ ["--marquee-duration" as string]: `${seconds}s` }}
          aria-label={label}
        >
          {[0, 1].map((copy) => (
            <Fragment key={copy}>
              {items.map((name, i) => (
                <li
                  key={name}
                  data-copy={copy || undefined}
                  aria-hidden={copy ? true : undefined}
                  className="flex items-end whitespace-nowrap"
                >
                  <span className="display text-[clamp(30px,3.7vw,58px)]">{name}</span>
                  <svg
                    viewBox="0 0 34 40"
                    className="mx-[clamp(20px,2.4vw,40px)] h-[clamp(20px,2.2vw,36px)]"
                    aria-hidden
                  >
                    <rect y={i % 3 === 0 ? 8 : 18} width="16" height="32" fill="var(--color-bld)" />
                    <rect
                      x="18"
                      y={i % 3 === 1 ? 0 : 12}
                      width="16"
                      height="40"
                      fill={i % 2 ? "var(--color-deep)" : "var(--color-bld)"}
                    />
                  </svg>
                </li>
              ))}
            </Fragment>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The banks and payment apps Savvo understands, going by. On phones a push of the page pushes them along too. */
export function WorksWith() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
          const way = Number(el.dataset.drift);
          gsap.fromTo(
            el,
            { x: () => (way > 0 ? -innerWidth * 0.7 : 0) },
            {
              x: () => (way > 0 ? 0 : -innerWidth * 0.7),
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.3,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-page pt-20 lg:pt-28" aria-labelledby="works-title">
      <h2 id="works-title" className="wrap display h2 pb-9 lg:pb-12">
        Works with your bank and your apps
      </h2>
      <div className="border-t border-rule">
        <Strip items={banks} label="Bank SMS formats Savvo reads" seconds={34} />
        <Strip items={apps} label="Payment apps whose alerts Savvo can read" reverse seconds={62} />
      </div>
      <p className="wrap pt-4 text-[14px] text-ink2">
        Names belong to their owners. Savvo isn’t affiliated with or endorsed by any bank or payment app.
      </p>
    </section>
  );
}
