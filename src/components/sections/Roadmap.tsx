"use client";

import { useRef } from "react";
import { Reveal } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";

type Status = "Building now" | "Next" | "Later";

// From the build plan's open items; nothing here is shipped yet.
const items: { title: string; body: string; status: Status }[] = [
  {
    title: "Logs even while Savvo is closed",
    body: "A quiet notification after each payment: “₹250 · Swiggy · Food”.",
    status: "Building now",
  },
  {
    title: "Play Store launch",
    body: "After friends have used it daily for two weeks. Want in early? Watch the repo for the first release.",
    status: "Next",
  },
  {
    title: "Quick add by voice, in your words",
    body: "Say “doodh wale ko 600 diye” and get ₹600 in Milk, today.",
    status: "Next",
  },
  {
    title: "Ask about your money",
    body: "“How much on food in November?” Answered from totals and categories only, with account numbers masked.",
    status: "Later",
  },
  {
    title: "iPhone, through Shortcuts",
    body: "iPhones don't let apps read SMS, so a one-minute Shortcuts setup forwards bank messages to Savvo.",
    status: "Later",
  },
  {
    title: "Your monthly report, saved for you",
    body: "On the 1st, last month's Excel or PDF is ready on your phone. Plus opt-in backup to move to a new phone.",
    status: "Later",
  },
];

const chip: Record<Status, string> = {
  "Building now": "bg-btn text-btn-fg",
  Next: "on-mint bg-mint text-heading",
  Later: "bg-surface text-heading ring-1 ring-line",
};

export function Roadmap() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-[36px] leading-[1.05] font-extrabold tracking-[-0.025em] text-heading sm:text-[52px]">
            What&apos;s next
          </h2>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink2">
            Everything above already works in the app. This is what we&apos;re building next, in the open.
          </p>
        </Reveal>

        <div data-timeline className="relative pl-9">
          <div className="absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-line" aria-hidden>
            <div data-line className="h-full w-full origin-top rounded-full bg-deep" />
          </div>
          <ol className="space-y-5">
            {items.map((it, i) => (
              <li key={it.title} className="relative">
                <Reveal delay={i * 0.04} className="relative rounded-[24px] bg-surface p-5 ring-1 ring-line sm:p-6">
                  <span className="absolute top-7 -left-[33px] size-4 rounded-full border-[3px] border-paper bg-deep" aria-hidden />
                  <span className={`inline-block rounded-full px-3 py-1 text-[12px] font-bold ${chip[it.status]}`}>
                    {it.status}
                  </span>
                  <h3 className="mt-3 text-[20px] leading-tight font-bold tracking-[-0.01em] text-heading">{it.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink2">{it.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
