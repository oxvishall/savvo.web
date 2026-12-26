"use client";

import { motion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import {
  Auto,
  Building,
  ChaiStall,
  Cloud,
  Envelope,
  PostBox,
  SunMoon,
  sceneColors as c,
  Tank,
  Tree,
} from "@/components/art/scenery";
import { ease } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";
import { STAGE } from "@/lib/stage";

const come = (delay: number, from: { x?: number; y?: number }) => ({
  initial: { opacity: 0, ...from },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 0.6, delay, ease },
});

/** What a payment app or Savvo says, as a slip of paper in the sky. */
function Slip({
  x,
  y,
  w,
  title,
  line,
  children,
}: {
  x: number;
  y: number;
  w: number;
  title: string;
  line: string;
  children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={children ? 92 : 56} rx="10" fill={c.light} />
      <text x="16" y="23" fontSize="12.5" fill={c.deep} opacity=".7">
        {title}
      </text>
      <text x="16" y="42" fontSize="14.5" fontWeight="600" fill={c.deep}>
        {line}
      </text>
      {children}
    </g>
  );
}

const stops: { title: string; body: string; street: string; art: ReactNode }[] = [
  {
    title: "The ₹20 chai",
    body: "Banks often don’t text about small UPI payments. Savvo can read the payment app’s alert instead, from a fixed list of payment and bank apps.",
    street: "₹20, from a Google Pay alert",
    art: (
      <>
        <Building x={380} g={270} w={86} h={150} />
        <Tree x={334} g={270} s={1.15} />
        <ChaiStall x={56} g={270} />
        <motion.g {...come(0.25, { y: -20 })}>
          <Slip x={228} y={26} w={214} title="Google Pay" line="₹20 paid to Raju Tea Stall" />
        </motion.g>
      </>
    ),
  },
  {
    title: "The auto you forgot",
    body: "Some apps send no alert when you pay. If you allow it, Savvo sees when a payment app was open, only the time and never the screen, and asks.",
    street: "11:31 AM, nothing logged yet",
    art: (
      <>
        <Building x={6} g={270} w={74} h={128} />
        <Building x={82} g={270} w={62} h={176} />
        <motion.g {...come(0.1, { x: -90 })}>
          <Auto x={96} g={270} />
        </motion.g>
        <motion.g {...come(0.45, { y: -20 })}>
          <Slip x={196} y={12} w={248} title="11:31 AM" line="Did you pay with Google Pay?">
            <rect x="16" y="54" width="112" height="27" rx="8" fill={c.deep} />
            <text x="72" y="72" fontSize="13" fontWeight="600" textAnchor="middle" fill={c.light}>
              Add payment
            </text>
            <text x="164" y="72" fontSize="13" fontWeight="600" textAnchor="middle" fill={c.deep}>
              No
            </text>
          </Slip>
        </motion.g>
      </>
    ),
  },
  {
    title: "Money that slipped away",
    body: "When your bank balance drops more than your payments explain, Home shows the gap. Add it, call it cash or ignore it. Savvo never guesses.",
    street: "₹120 left HDFC, ending 4821",
    art: (
      <>
        <Building x={0} g={270} w={86} h={104} />
        <Building x={372} g={270} w={88} h={134} />
        <rect x="104" y="176" width="246" height="94" fill={c.near} />
        <rect x="96" y="168" width="262" height="10" fill={c.deep} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={124 + i * 36} y="200" width="20" height="30" fill={c.light} />
        ))}
        <Tank x={140} g={168} share={0.46} />
        <path
          d="M244 129h30v14"
          fill="none"
          stroke={c.deep}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path d="M274 150c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill={c.accent} {...come(0.5, { y: -8 })} />
        <text x="298" y="116" fontSize="17" fontWeight="600" fill={c.ink}>
          ₹120 missing
        </text>
      </>
    ),
  },
  {
    title: "Two messages, one payment",
    body: "The same payment often arrives as a bank SMS and an app alert. Savvo matches them and keeps one, with the friendlier name.",
    street: "Anita Sharma ₹450, logged once",
    art: (
      <>
        <Building x={300} g={270} w={70} h={118} />
        <Building x={372} g={270} w={84} h={170} />
        <Cloud x={330} y={30} s={1.2} />
        <PostBox x={176} g={270} />
        <motion.g {...come(0.2, { x: -60 })}>
          <Envelope x={22} y={56}>
            Bank SMS ₹450
          </Envelope>
        </motion.g>
        <motion.g {...come(0.4, { x: 60 })}>
          <Envelope x={262} y={84}>
            PhonePe ₹450
          </Envelope>
        </motion.g>
      </>
    ),
  },
];

/**
 * The payments other trackers miss, as one street. On wide screens the section pins and scrolling walks along it,
 * the far city moving slower behind; on phones the same walk fits the screen, one stop at a time.
 */
export function SmallPayments() {
  const root = useRef<HTMLElement>(null);
  const street = useRef<HTMLDivElement>(null);
  const far = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = street.current!;
        const distance = () => el.offsetWidth - window.innerWidth;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .to(el, { x: () => -distance() }, 0)
          .to(far.current, { x: () => -distance() * 0.4 }, 0);
      });
      mm.add(STAGE, () => {
        const el = street.current!;
        const distance = () => el.offsetWidth - root.current!.offsetWidth;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          })
          .to(el, { x: () => -distance() }, 0)
          .to(far.current, { x: () => -distance() * 0.35 }, 0)
          .fromTo("[data-walked]", { scaleX: 0 }, { scaleX: 1 }, 0)
          // The day goes by on the way: up to noon and down again.
          .to("[data-sun]", { x: () => root.current!.offsetWidth * 0.66 }, 0)
          .to("[data-sun]", { y: () => -innerHeight * 0.08, duration: 0.25, ease: "sine.out" }, 0)
          .to("[data-sun]", { y: 0, duration: 0.25, ease: "sine.in" }, 0.25);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="scene peach relative overflow-hidden motion-reduce:lg:overflow-x-auto lg:h-[100svh] lg:min-h-[640px] stage:h-[calc(100lvh+390vw)] stage:overflow-visible"
      aria-labelledby="small-title"
    >
      <div className="lg:h-full stage:sticky stage:top-0 stage:h-lvh stage:overflow-clip">
        <span
          data-sun
          className="absolute top-[47%] left-[9vw] hidden size-[16vw] max-w-[110px] max-h-[110px] stage:block"
          aria-hidden
        >
          <SunMoon className="size-full" />
        </span>
        <svg
          ref={far}
          viewBox="0 0 2400 210"
          className="absolute bottom-16 left-0 hidden h-[24svh] w-auto max-w-none lg:block stage:bottom-[calc(60px+var(--bar))] stage:block stage:h-[32svh]"
          aria-hidden
        >
          {[
            90, 140, 110, 176, 128, 82, 150, 196, 134, 100, 164, 118, 146, 88, 180, 132, 104, 158, 122, 94, 170, 126,
            140, 98,
          ].map((h, i) => (
            <rect key={i} x={i * 100} y={210 - h} width="97" height={h} fill={c.far} />
          ))}
        </svg>

        <div
          ref={street}
          className="relative lg:flex lg:h-full lg:w-max lg:pr-[6vw] stage:flex stage:h-full stage:w-max"
        >
          <div className="wrap flex flex-col justify-center pt-20 stage:w-screen stage:justify-start stage:pt-[13svh] lg:mx-0 lg:w-[46vw] lg:max-w-none lg:pt-0 lg:pr-[4vw] lg:pb-[16svh] lg:pl-[max(var(--edge),calc((100vw-1520px)/2+var(--edge)))]">
            <h2 id="small-title" className="display h2">
              The small payments count too
            </h2>
            <p className="lead mt-5 max-w-[27em] text-[var(--s-ink2)]">
              Chai, autos and snacks are where a month quietly goes. They’re also what most trackers miss.
            </p>
          </div>

          {stops.map((s) => (
            <article
              key={s.title}
              className="flex flex-col pt-14 lg:h-full lg:w-[clamp(540px,46vw,800px)] lg:pt-[14svh] stage:h-full stage:w-screen stage:pt-[clamp(56px,11svh,92px)]"
            >
              <div className="max-lg:wrap lg:px-6">
                <h3 className="display h3">{s.title}</h3>
                <p className="mt-2.5 max-w-[30em] text-[17px] leading-[1.5] text-[var(--s-ink2)]">{s.body}</p>
              </div>
              <div className="mt-auto pt-6 max-lg:mx-auto max-lg:w-full max-lg:max-w-[520px] max-lg:px-3 lg:px-2">
                <svg
                  viewBox="0 0 460 270"
                  className="block w-full lg:max-h-[50svh] overflow-visible"
                  preserveAspectRatio="xMidYMax meet"
                  aria-hidden
                >
                  {s.art}
                </svg>
              </div>
              <p className="z-10 flex h-14 shrink-0 items-center justify-center bg-[var(--s-deep)] px-6 text-center text-[15px] font-medium text-[#ffe9a0] lg:h-16 lg:text-[17px] stage:h-[calc(60px+var(--bar))] stage:pb-[var(--bar)]">
                {s.street}
              </p>
            </article>
          ))}
          <span
            className="absolute inset-x-0 bottom-0 hidden h-16 bg-[var(--s-deep)] lg:block stage:block stage:h-[calc(60px+var(--bar))]"
            aria-hidden
          />
        </div>
        {/* How far along the street you are, as its kerb. */}
        <span
          data-walked
          className="absolute inset-x-0 bottom-[calc(57px+var(--bar))] z-20 hidden h-[3px] origin-left bg-[#ffe9a0] stage:block"
          aria-hidden
        />
      </div>
    </section>
  );
}
