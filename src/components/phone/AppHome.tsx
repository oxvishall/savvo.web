"use client";

import { AnimatePresence, motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { Mark } from "@/components/brand/Mark";
import { rupees } from "@/components/ui";
import { CategoryIcon, tileColor, type Glyph } from "./icons";

export type Payment = {
  id: string;
  payee: string;
  category: string;
  glyph: Glyph;
  time: string;
  amount: number;
  /** Money in (green ↙) instead of out. */
  received?: boolean;
};

/** A number that springs to its new value, shown in rupees (like the app's AnimatedRupees). */
export function AnimatedRupees({ value, className }: { value: number; className?: string }) {
  const spring = useSpring(value, { stiffness: 90, damping: 20 });
  const text = useTransform(spring, (v) => rupees(v));
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span className={className}>{text}</motion.span>;
}

function Ring({ pct }: { pct: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const color = pct > 0.9 ? "#ff3b30" : pct > 0.75 ? "#ff9500" : "#34c759";
  return (
    <div className="relative size-[66px]">
      <svg viewBox="0 0 66 66" className="size-full -rotate-90">
        <circle cx="33" cy="33" r={r} fill="none" stroke="#e5e5ea" strokeWidth="7" />
        <motion.circle
          cx="33"
          cy="33"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[13px] font-bold text-ink">
        {Math.round(pct * 100)}%
      </span>
    </div>
  );
}

export function PaymentRow({ p, fresh = false }: { p: Payment; fresh?: boolean }) {
  return (
    <div className="relative flex items-center gap-3 px-3.5 py-2.5">
      {fresh && (
        <motion.span
          className="absolute inset-0 bg-mint/45"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.6, delay: 0.5 }}
          aria-hidden
        />
      )}
      <span className={`relative grid size-9 shrink-0 place-items-center rounded-[11px] text-ink/85 ${tileColor[p.glyph]}`}>
        <CategoryIcon name={p.glyph} className="size-[18px]" />
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block truncate text-[14px] font-medium text-ink">{p.payee}</span>
        <span className="block text-[11.5px] text-ink2">
          {p.category} · {p.time}
        </span>
      </span>
      <span className={`relative text-[14.5px] font-bold ${p.received ? "text-[#248a3d]" : "text-ink"}`}>
        {p.received ? "+" : ""}
        {rupees(p.amount)}
      </span>
    </div>
  );
}

const week = [0.12, 0.3, 0.08, 0.42, 0.66, 0.92, 0.5];

/** The app's Home tab: spent this month with the budget ring, 7-day chart, latest payments, tab bar. */
export function AppHome({
  spent,
  budget = 30000,
  today,
  latest,
  freshId,
}: {
  spent: number;
  budget?: number;
  today: number;
  latest: Payment[];
  freshId?: string;
}) {
  return (
    <div className="absolute inset-0 pt-12">
      <div className="flex items-center justify-between px-4 pb-2">
        <span className="text-[22px] font-bold tracking-[-0.01em] text-ink">Good evening</span>
        <Mark size={26} />
      </div>

      <div className="mx-3 flex items-center justify-between rounded-[20px] bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
        <div>
          <p className="text-[11.5px] text-ink2">Spent in December</p>
          <AnimatedRupees value={spent} className="block text-[30px] leading-tight font-bold tracking-[-0.02em] text-ink" />
          <p className="text-[11px] text-ink2">
            <AnimatedRupees value={budget - spent} /> left of {rupees(budget)}
          </p>
        </div>
        <Ring pct={spent / budget} />
      </div>

      <div className="mx-3 mt-2.5 inline-flex items-center gap-1 rounded-full bg-butter px-2.5 py-1 text-[11px] font-semibold text-ink">
        ✦ 2 need review ›
      </div>

      <div className="mx-3 mt-2.5 rounded-[20px] bg-white px-4 pt-3 pb-2.5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] text-ink2">Today</p>
            <AnimatedRupees value={today} className="block text-[18px] leading-tight font-bold text-ink" />
          </div>
          <div className="text-right">
            <p className="text-[11px] text-ink2">Last 7 days</p>
            <p className="text-[12.5px] font-semibold text-ink">₹5,677</p>
          </div>
        </div>
        <div className="mt-2 flex h-[58px] items-end justify-between gap-2">
          {week.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <motion.div
                className={`w-full rounded-[6px] ${i === 6 ? "bg-deep" : "bg-mint"}`}
                animate={{ height: `${Math.max(i === 6 ? Math.min(0.2 + today / 2500, 1) : h, 0.06) * 46}px` }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              />
              <span className={`text-[9.5px] ${i === 6 ? "font-bold text-deep" : "text-ink2"}`}>
                {"MTWTFSS"[i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-3 px-4 pb-1.5 text-[16px] font-bold text-ink">Latest</p>
      <div className="mx-3 overflow-hidden rounded-[20px] bg-white">
        <AnimatePresence initial={false}>
          {latest.slice(0, 4).map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="border-b border-ios last:border-0"
            >
              <PaymentRow p={p} fresh={p.id === freshId} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <TabBar />
    </div>
  );
}

function TabBar() {
  const tabs = ["Home", "Activity", "", "Insights", "Settings"];
  return (
    <div className="absolute inset-x-3 bottom-3 flex h-[62px] items-center justify-around rounded-[31px] bg-white/80 shadow-[0_8px_24px_rgba(0,0,0,.08)] backdrop-blur-md">
      {tabs.map((t, i) =>
        t === "" ? (
          <span key={i} className="grid size-11 place-items-center rounded-full bg-deep text-2xl leading-none text-white">
            +
          </span>
        ) : (
          <span
            key={t}
            className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold ${i === 0 ? "bg-mint/50 text-deep" : "text-ink2"}`}
          >
            {t}
          </span>
        ),
      )}
    </div>
  );
}
