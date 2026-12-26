"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HomeScreen } from "@/components/phone/HomeScreen";
import { Phone } from "@/components/phone/Phone";
import { ease } from "@/components/ui";
import { introPlaying } from "@/lib/intro";

// Made-up messages in the shape real ones arrive in (fake accounts, references and names).
const events = [
  {
    from: "VM-HDFCBK",
    app: "Messages",
    text: "Rs.250.00 debited from a/c XX4821 to VPA swiggy.food@axis. UPI Ref 634218875120.",
    amount: 250,
    saved: "Swiggy · Food",
  },
  {
    from: "Payment sent",
    app: "Google Pay",
    text: "₹20 paid to Raju Tea Stall",
    amount: 20,
    saved: "Raju Tea Stall · Food",
  },
  {
    from: "JD-SBIUPI",
    app: "Messages",
    text: "Dear UPI user A/C X7731 debited by 189.0 trf to UBER INDIA Refno 634299001234.",
    amount: 189,
    saved: "Uber · Travel",
  },
];

/** The demo stops after this many payments, so nothing moves forever. */
const ROUNDS = 4;
const start = { spent: 28997, today: 1050, payments: 3 };

/** The hero's phone: a message arrives, Savvo logs it, the total and today's building grow. */
export function HeroDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  // Each payment has three beats: the message, the saved note, quiet.
  const [beat, setBeat] = useState(-1);

  useEffect(() => {
    if (!inView || beat >= events.length * 3 * ROUNDS - 1) return;
    const wait = beat === -1 ? (introPlaying() ? 3600 : 1500) : [2300, 2600, 1700][beat % 3];
    const id = setTimeout(() => setBeat((b) => b + 1), wait);
    return () => clearTimeout(id);
  }, [inView, beat]);

  const logged = beat < 0 ? 0 : Math.floor((beat + 2) / 3);
  let out = 0;
  for (let i = 0; i < logged; i++) out += events[i % events.length].amount;
  const now = beat < 0 ? undefined : events[Math.floor(beat / 3) % events.length];
  const note = !now || beat % 3 === 2 ? null : beat % 3 === 0 ? "message" : "saved";

  return (
    <div ref={ref} className="hero-phone" role="img" aria-label="Savvo on an Android phone, logging payments by itself">
      <Phone>
        <HomeScreen spent={start.spent + out} today={start.today + out} payments={start.payments + logged} />
        <AnimatePresence mode="wait">
          {note && now && (
            <motion.div
              key={`${beat}-${note}`}
              initial={{ y: -120 }}
              animate={{ y: 0 }}
              exit={{ y: -120 }}
              transition={{ duration: 0.38, ease }}
              className="absolute inset-x-2 top-9 z-40 rounded-[20px] bg-page px-4 py-3 text-ink shadow-[0_10px_30px_-10px_rgba(11,53,39,.45)] dark:bg-[#22382e]"
            >
              <p className="text-[11px] text-ink2">{note === "message" ? now.app : "Savvo"} · now</p>
              <p className="mt-1 text-[13.5px] font-semibold">
                {note === "message" ? now.from : `₹${now.amount} saved`}
              </p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-ink2">
                {note === "message" ? now.text : `${now.saved}. Tap to change.`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </Phone>
    </div>
  );
}
