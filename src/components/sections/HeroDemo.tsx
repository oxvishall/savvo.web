"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { AppHome, type Payment } from "@/components/phone/AppHome";
import { Phone } from "@/components/phone/Phone";

type Source = { kind: "sms" | "alert"; from: string; text: string; label: string };
type Event = Payment & { source: Source };

// Made-up messages in the shape real ones arrive in (fake accounts, references and names).
const events: Event[] = [
  {
    id: "e1",
    payee: "Swiggy",
    category: "Food",
    glyph: "food",
    time: "8:42 PM",
    amount: 250,
    source: {
      kind: "sms",
      from: "VM-HDFCBK",
      text: "Rs.250.00 debited from a/c **4821 to VPA swiggy.food@axis on 06-12-26. UPI Ref 634218875120.",
      label: "Bank SMS → Food",
    },
  },
  {
    id: "e2",
    payee: "Raju Tea Stall",
    category: "Food",
    glyph: "chai",
    time: "8:44 PM",
    amount: 20,
    source: {
      kind: "alert",
      from: "Google Pay",
      text: "₹20 paid to Raju Tea Stall",
      label: "App alert → no SMS needed",
    },
  },
  {
    id: "e3",
    payee: "Uber",
    category: "Travel",
    glyph: "travel",
    time: "8:51 PM",
    amount: 189,
    source: {
      kind: "sms",
      from: "JD-SBIUPI",
      text: "Dear UPI user A/C X7731 debited by 189.0 on 06Dec26 trf to UBER INDIA Refno 634299001234.",
      label: "Bank SMS → Travel",
    },
  },
  {
    id: "e4",
    payee: "Priya S",
    category: "Money in",
    glyph: "salary",
    time: "9:02 PM",
    amount: 1500,
    received: true,
    source: {
      kind: "sms",
      from: "VM-ICICIT",
      text: "Acct XX905 credited with Rs 1,500.00 from Priya S via UPI. Ref 634301157788.",
      label: "Money in, kept apart",
    },
  },
];

const start: Payment[] = [
  { id: "s1", payee: "Kumar General Store", category: "Groceries", glyph: "groceries", time: "3:00 PM", amount: 232 },
  { id: "s2", payee: "Petrol", category: "Fuel", glyph: "fuel", time: "2:46 PM", amount: 200 },
  { id: "s3", payee: "Ramesh Dairy", category: "Groceries", glyph: "groceries", time: "8:05 AM", amount: 600 },
];

const BASE = { spent: 18240, today: 1032 };

/** The hero's phone: payments arrive as SMS or app alerts and log themselves, one after another. */
export function HeroDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(0); // index into events
  const [logged, setLogged] = useState(0); // how many events are logged

  useEffect(() => {
    if (!inView) return;
    const showing = logged === step; // notification is up, not yet logged
    const delay = step >= events.length ? 2600 : showing ? 1900 : 1700;
    const id = setTimeout(() => {
      if (step >= events.length) {
        setStep(0);
        setLogged(0);
      } else if (showing) setLogged(step + 1);
      else setStep(step + 1);
    }, delay);
    return () => clearTimeout(id);
  }, [inView, step, logged]);

  const done = events.slice(0, logged);
  const out = done.filter((e) => !e.received).reduce((s, e) => s + e.amount, 0);
  const latest: Payment[] = [...[...done].reverse(), ...start];
  const current = step < events.length && logged === step ? events[step] : undefined;
  const last = logged > 0 ? events[logged - 1] : undefined;

  return (
    <div ref={ref} className="relative flex flex-col items-center">
      <div className="relative h-[561px] w-[275px] sm:h-auto sm:w-auto">
        <Phone className="absolute top-0 left-0 origin-top-left scale-[.86] sm:relative sm:scale-100">
          <AppHome spent={BASE.spent + out} today={BASE.today + out} latest={latest} freshId={last?.id} />
          <AnimatePresence>
            {current && (
              <motion.div
                key={current.id}
                initial={{ y: -110, opacity: 0, scale: 0.96 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 120, opacity: 0, scale: 0.6, filter: "blur(4px)" }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="absolute inset-x-2.5 top-11 z-40 rounded-[22px] bg-white/95 p-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,.35)] ring-1 ring-black/5 backdrop-blur"
              >
                <Notification source={current.source} />
              </motion.div>
            )}
          </AnimatePresence>
        </Phone>

        {/* Where each payment came from, beside the phone on wide screens. */}
        <div className="pointer-events-none absolute top-1/2 -left-44 hidden w-40 xl:block">
          <AnimatePresence mode="wait">
            {last && (
              <motion.div
                key={last.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="rounded-2xl bg-white/80 px-3.5 py-2.5 text-[13px] font-semibold text-forest shadow-lg ring-1 ring-forest/5 backdrop-blur"
              >
                <span className="mb-0.5 block text-[11px] font-bold tracking-wider text-deep uppercase">Logged ✓</span>
                {last.source.label}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex h-10 items-center xl:hidden" aria-live="polite">
        <AnimatePresence mode="wait">
          {last && (
            <motion.span
              key={last.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-full bg-white/80 px-4 py-2 text-[13px] font-semibold text-forest shadow ring-1 ring-forest/5"
            >
              ✓ {last.payee} logged · {last.source.label}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Notification({ source }: { source: Source }) {
  const sms = source.kind === "sms";
  return (
    <div className="flex gap-2.5">
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white ${
          sms ? "bg-[#1a73e8]" : "bg-forest"
        }`}
        aria-hidden
      >
        {sms ? (
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
            <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z" />
          </svg>
        ) : (
          "₹"
        )}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] text-ink2">
          <span className="font-semibold text-ink">{source.from}</span> · {sms ? "Messages" : "Payment app"} · now
        </p>
        <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-ink">{source.text}</p>
      </div>
    </div>
  );
}
