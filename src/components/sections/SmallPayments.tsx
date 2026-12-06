"use client";

import { motion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { CategoryIcon } from "@/components/phone/icons";
import { Eyebrow, Reveal } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";

const ease = [0.33, 1, 0.68, 1] as const;
const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 0.55, delay, ease },
});

function Alert({ app, text, tone = "forest" }: { app: string; text: string; tone?: "forest" | "blue" | "purple" }) {
  const bg = { forest: "bg-forest", blue: "bg-[#1a73e8]", purple: "bg-[#5f259f]" }[tone];
  return (
    <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-[0_10px_30px_-12px_rgba(15,61,46,.3)]">
      <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white ${bg}`}>
        ₹
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-ink">{app}</p>
        <p className="truncate text-[12.5px] text-ink2">{text}</p>
      </div>
    </div>
  );
}

function Btn({ children, primary }: { children: ReactNode; primary?: boolean }) {
  return (
    <span
      className={`grid h-10 flex-1 place-items-center rounded-full text-[13px] font-semibold ${
        primary ? "bg-forest text-white" : "bg-ios text-ink"
      }`}
    >
      {children}
    </span>
  );
}

const cards: { title: string; body: string; ui: ReactNode; tint: string }[] = [
  {
    title: "The ₹20 chai, caught.",
    body: "Banks often skip SMS for small UPI payments and UPI Lite. Savvo can read the payment app's alert instead, only from a fixed list of payment and bank apps. Anything that isn't a payment is dropped.",
    tint: "from-[#fff3e8] to-peach",
    ui: (
      <div className="space-y-3">
        <motion.div {...inView(0)}>
          <Alert app="Google Pay" text="₹20 paid to Raju Tea Stall" />
        </motion.div>
        <motion.div {...inView(0.35)} className="flex justify-center text-deep" aria-hidden>
          ↓
        </motion.div>
        <motion.div {...inView(0.6)} className="flex items-center gap-3 rounded-2xl bg-white p-3">
          <span className="grid size-9 place-items-center rounded-[11px] bg-peach text-ink/80">
            <CategoryIcon name="chai" className="size-[18px]" />
          </span>
          <span className="flex-1">
            <span className="block text-[13.5px] font-medium text-ink">Raju Tea Stall</span>
            <span className="block text-[11.5px] text-ink2">Food · from app alert</span>
          </span>
          <span className="text-[14px] font-bold text-ink">₹20</span>
        </motion.div>
      </div>
    ),
  },
  {
    title: "“Did you pay with Google Pay?”",
    body: "Some apps don't send any alert when you send money. If you allow it, Savvo sees when a payment app was open (the time only, never the screen) and simply asks. You decide; nothing is added on its own.",
    tint: "from-[#eaf5ff] to-sky",
    ui: (
      <motion.div {...inView(0.1)} className="rounded-2xl bg-white p-4">
        <p className="text-[11px] font-semibold text-ink2">11:31 AM · 1 of 2</p>
        <p className="mt-1 text-[16px] font-bold text-ink">Did you pay with Google Pay?</p>
        <p className="mt-1 text-[12.5px] text-ink2">Nothing was logged around then.</p>
        <div className="mt-3.5 flex gap-2">
          <Btn>No</Btn>
          <Btn primary>Add payment</Btn>
        </div>
      </motion.div>
    ),
  },
  {
    title: "Money that slipped through.",
    body: "When your bank balance drops more than the logged payments explain, Home shows the gap. Add it as an expense, mark it as cash, or ignore it. Never guessed for you.",
    tint: "from-[#fffbe6] to-butter",
    ui: (
      <motion.div {...inView(0.1)} className="rounded-2xl bg-white p-4">
        <p className="text-[11px] font-bold tracking-wider text-[#b25000] uppercase">Missing amount</p>
        <p className="mt-1 text-[22px] font-bold text-ink">₹120</p>
        <p className="text-[12.5px] text-ink2">left HDFC ·· 4821 without a payment logged.</p>
        <div className="mt-3.5 flex gap-2">
          <Btn primary>Add</Btn>
          <Btn>Cash</Btn>
          <Btn>Ignore</Btn>
        </div>
      </motion.div>
    ),
  },
  {
    title: "Never counted twice.",
    body: "The same payment often arrives as a bank SMS and an app alert. Savvo matches them by UPI reference, or amount and time, and keeps one: the bank's numbers with the app's friendlier name.",
    tint: "from-[#eef8ea] to-sage",
    ui: (
      <div className="relative">
        <motion.div {...inView(0)}>
          <Alert app="VM-HDFCBK · SMS" text="Rs.450 debited to VPA q12345@ybl" tone="blue" />
        </motion.div>
        <motion.div {...inView(0.2)} className="mt-2">
          <Alert app="PhonePe" text="₹450 paid to Anita Sharma" tone="purple" />
        </motion.div>
        <motion.div
          {...inView(0.55)}
          className="mt-3 flex items-center justify-between rounded-2xl bg-forest px-4 py-3 text-white"
        >
          <span className="text-[13.5px] font-semibold">Anita Sharma · ₹450</span>
          <span className="rounded-full bg-mint px-2 py-0.5 text-[11px] font-bold text-forest">Logged once</span>
        </motion.div>
      </div>
    ),
  },
];

/**
 * Payments other trackers miss. On wide screens the section pins and the cards slide sideways as you scroll;
 * on phones they stack.
 */
export function SmallPayments() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f8f7_0%,#e9f7f0_100%)] py-24 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <Eyebrow>Catches what banks skip</Eyebrow>
          <h2 className="mt-3 text-[36px] leading-[1.05] font-extrabold tracking-[-0.025em] text-forest sm:text-[52px]">
            Even the payments other trackers miss.
          </h2>
        </Reveal>
      </div>

      <div
        ref={track}
        className="mx-auto mt-10 flex max-w-6xl flex-col gap-5 px-5 lg:mx-0 lg:max-w-none lg:flex-row lg:gap-6 lg:pr-20 lg:pl-[max(20px,calc((100vw-72rem)/2+20px))]"
      >
        {cards.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 0.05}
            className={`flex shrink-0 flex-col justify-between gap-6 rounded-[32px] bg-gradient-to-br ${c.tint} p-6 sm:p-8 lg:w-[440px]`}
          >
            <div className="rounded-3xl bg-white/50 p-4 backdrop-blur-sm">{c.ui}</div>
            <div>
              <h3 className="text-[24px] leading-tight font-bold tracking-[-0.015em] text-forest">{c.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-forest/75">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
