"use client";

import { motion } from "framer-motion";
import { CategoryIcon } from "./icons";

const ease = [0.33, 1, 0.68, 1] as const;
const pop = (delay: number) => ({
  initial: { opacity: 0, y: 14, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.5, delay, ease },
});

/** Android Messages: the bank's SMS arrives. */
export function SmsScreen() {
  return (
    <div className="absolute inset-0 bg-white pt-10">
      <div className="flex items-center gap-3 px-4 pb-3">
        <span className="text-[18px] text-ink" aria-hidden>
          ←
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-[#1a73e8] text-[13px] font-bold text-white">H</span>
        <span>
          <span className="block text-[14px] font-semibold text-ink">VM-HDFCBK</span>
          <span className="block text-[10.5px] text-ink2">Verified business</span>
        </span>
      </div>
      <div className="space-y-3 px-3 pt-3">
        <p className="text-center text-[10.5px] text-ink2">Today · 8:41 PM</p>
        <motion.div {...pop(0.1)} className="max-w-[86%] rounded-[20px] rounded-tl-md bg-ios px-3.5 py-2.5 text-[12.5px] leading-snug text-ink">
          Rs.250.00 debited from a/c **4821 to VPA swiggy.food@axis on 06-12-26. UPI Ref 634218875120.
        </motion.div>
        <motion.div {...pop(0.5)} className="flex items-center gap-2 rounded-2xl bg-mint/40 px-3 py-2.5 text-[12px] font-medium text-forest">
          <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="currentColor" aria-hidden>
            <path d="M6.4 11.2 3.2 8l1.1-1.1 2.1 2.1 5.3-5.3L12.8 4.8z" />
          </svg>
          Savvo logged this payment.
        </motion.div>
      </div>
    </div>
  );
}

/** What Savvo pulls out of that SMS. */
export function ParseScreen() {
  const fields = [
    ["Amount", "₹250"],
    ["Direction", "Money out ↗"],
    ["Paid to", "Swiggy"],
    ["From", "HDFC Bank ·· 4821"],
    ["UPI ref", "634218875120"],
    ["When", "Today, 8:41 PM"],
  ];
  return (
    <div className="absolute inset-0 bg-ios px-3 pt-14">
      <p className="px-1 text-[11px] font-bold tracking-widest text-deep uppercase">Read from bank SMS</p>
      <div className="mt-2 overflow-hidden rounded-[20px] bg-white">
        {fields.map(([k, v], i) => (
          <motion.div
            key={k}
            {...pop(0.08 * i)}
            className="flex items-center justify-between border-b border-ios px-4 py-3 last:border-0"
          >
            <span className="text-[12.5px] text-ink2">{k}</span>
            <span className={`text-[13.5px] font-semibold ${k === "Direction" ? "text-out" : "text-ink"}`}>{v}</span>
          </motion.div>
        ))}
      </div>
      <motion.p {...pop(0.6)} className="mt-3 px-1 text-[11.5px] leading-snug text-ink2">
        Account numbers stay masked. The SMS is matched to the same payment from your payment app, so it&apos;s
        never counted twice.
      </motion.p>
    </div>
  );
}

/** The payment, sorted, waiting for one tap. */
export function ReviewScreen() {
  const chips = [
    { label: "Food", on: true },
    { label: "Groceries" },
    { label: "Shopping" },
    { label: "Travel" },
  ];
  return (
    <div className="absolute inset-0 bg-ios/60 pt-12">
      <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white px-5 pt-3 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,.08)]">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-track" />
        <motion.div {...pop(0.05)} className="mt-5 flex flex-col items-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-peach text-ink/80">
            <CategoryIcon name="food" className="size-7" />
          </span>
          <p className="mt-3 text-[40px] leading-none font-bold tracking-tight text-ink">₹250</p>
          <p className="mt-1.5 text-[13px] text-ink2">
            to <span className="font-semibold text-ink">Swiggy</span> · 8:41 PM
          </p>
        </motion.div>
        <motion.div {...pop(0.25)} className="mt-5 flex flex-wrap justify-center gap-2">
          {chips.map((c) => (
            <span
              key={c.label}
              className={`rounded-full px-3.5 py-2 text-[12.5px] font-semibold ${
                c.on ? "bg-forest text-white" : "bg-ios text-ink2"
              }`}
            >
              {c.on ? "✓ " : ""}
              {c.label}
            </span>
          ))}
        </motion.div>
        <motion.p {...pop(0.4)} className="mt-4 text-center text-[11.5px] text-ink2">
          Picked from the payee. Change it once and Savvo remembers.
        </motion.p>
        <motion.div {...pop(0.5)} className="mt-4 grid h-12 place-items-center rounded-full bg-forest text-[14px] font-semibold text-white">
          Looks right
        </motion.div>
      </div>
    </div>
  );
}

/** Home's "Savvo noticed" cards. */
export function NoticedScreen() {
  const cards = [
    {
      kind: "Heads up",
      tint: "from-[#ffe2cc] to-[#ffd6ba]",
      text: "Food delivery is ₹1,240 this week, ₹400 more than usual.",
      icon: "⚠︎",
    },
    {
      kind: "Nice",
      tint: "from-[#e3f6dc] to-[#d4edc9]",
      text: "You're ₹3,200 under budget with 9 days to go. On track.",
      icon: "✓",
    },
    {
      kind: "Tip",
      tint: "from-[#e6dbfb] to-[#cdb4f6]",
      text: "3 small chai payments a day add up to ₹1,800 a month.",
      icon: "✦",
    },
  ];
  return (
    <div className="absolute inset-0 bg-ios px-3 pt-14">
      <p className="px-1 text-[18px] font-bold text-ink">Savvo noticed</p>
      <div className="mt-3 space-y-2.5">
        {cards.map((c, i) => (
          <motion.div key={c.kind} {...pop(0.12 * i)} className={`rounded-[20px] bg-gradient-to-br ${c.tint} p-4`}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[10.5px] font-bold tracking-wider text-ink uppercase">
              {c.icon} {c.kind}
            </span>
            <p className="mt-2.5 text-[14px] leading-snug font-semibold text-ink">{c.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
