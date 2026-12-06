"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { CategoryIcon, tileColor, type Glyph } from "@/components/phone/icons";
import { Eyebrow, Reveal } from "@/components/ui";

const ease = [0.33, 1, 0.68, 1] as const;

/** A bento tile with a soft mint spotlight that follows the cursor. */
function Tile({ className = "", children }: { className?: string; children: ReactNode }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      onMouseMove={onMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`group relative overflow-hidden rounded-[28px] bg-white p-6 ring-1 ring-forest/5 sm:p-7 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x) var(--y), rgba(168,230,207,.35), transparent 60%)" }}
        aria-hidden
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

function Text({ title, body }: { title: string; body: string }) {
  return (
    <div className="mt-auto pt-6">
      <h3 className="text-[21px] leading-tight font-bold tracking-[-0.01em] text-forest">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-ink2">{body}</p>
    </div>
  );
}

const cats: [string, Glyph][] = [
  ["Food", "food"],
  ["Groceries", "groceries"],
  ["Travel", "travel"],
  ["Fuel", "fuel"],
  ["Bills", "bills"],
  ["Shopping", "shopping"],
  ["Chai & snacks", "chai"],
  ["Salary", "salary"],
];

function Categories() {
  return (
    <div className="flex flex-wrap gap-2">
      {cats.map(([label, g], i) => (
        <motion.span
          key={label}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
          className={`inline-flex items-center gap-1.5 rounded-full py-1.5 pr-3.5 pl-1.5 text-[13.5px] font-semibold text-ink ${tileColor[g]}`}
        >
          <span className="grid size-6 place-items-center rounded-full bg-white/70">
            <CategoryIcon name={g} className="size-3.5" />
          </span>
          {label}
        </motion.span>
      ))}
      <span className="inline-flex items-center rounded-full border border-dashed border-forest/25 px-3.5 py-1.5 text-[13.5px] font-semibold text-forest/60">
        + your own
      </span>
    </div>
  );
}

/** "200 petrol" types itself, then becomes a payment. */
function QuickAdd() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const phrase = "200 petrol";
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen || n >= phrase.length) return;
    const id = setTimeout(() => setN(n + 1), 90);
    return () => clearTimeout(id);
  }, [seen, n]);
  const done = n >= phrase.length;
  return (
    <div ref={ref} className="space-y-3">
      <div className="flex h-12 items-center rounded-2xl bg-ios px-4 text-[17px] font-medium text-ink">
        {phrase.slice(0, n)}
        <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-deep" />
      </div>
      <motion.div
        animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.4, ease }}
        className="flex items-center gap-3 rounded-2xl bg-sky/60 px-4 py-3"
      >
        <CategoryIcon name="fuel" className="size-5 text-ink/80" />
        <span className="flex-1 text-[14px] font-semibold text-ink">Fuel · today</span>
        <span className="text-[16px] font-bold text-ink">₹200</span>
      </motion.div>
    </div>
  );
}

function SalaryDay() {
  return (
    <div className="grid grid-cols-7 gap-1.5 text-center text-[12px] font-semibold">
      {Array.from({ length: 14 }, (_, i) => i + 22).map((d) => {
        const day = d > 31 ? d - 31 : d;
        const pay = day === 25;
        return (
          <motion.span
            key={d}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (d - 22) * 0.03 }}
            className={`grid aspect-square place-items-center rounded-xl ${
              pay ? "bg-forest text-white" : day >= 25 || d > 31 ? "bg-mint/50 text-forest" : "bg-ios text-ink2"
            }`}
          >
            {day}
          </motion.span>
        );
      })}
    </div>
  );
}

function InOut() {
  return (
    <div className="space-y-2">
      {[
        { label: "Money out", v: "₹18,729", arrow: "↗", c: "text-out bg-out/10" },
        { label: "Money in", v: "₹51,500", arrow: "↙", c: "text-[#248a3d] bg-in/15" },
        { label: "Left of income", v: "₹32,771", arrow: "=", c: "text-forest bg-mint/50" },
      ].map((r, i) => (
        <motion.div
          key={r.label}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, ease }}
          className="flex items-center gap-3 rounded-2xl bg-ios px-3 py-2.5"
        >
          <span className={`grid size-8 place-items-center rounded-full text-[15px] font-bold ${r.c}`}>{r.arrow}</span>
          <span className="flex-1 text-[14px] text-ink2">{r.label}</span>
          <span className="text-[15px] font-bold text-ink">{r.v}</span>
        </motion.div>
      ))}
    </div>
  );
}

function Insights() {
  const bars: [string, number, string][] = [
    ["Food", 0.82, "bg-peach"],
    ["Groceries", 0.64, "bg-sage"],
    ["Travel", 0.45, "bg-sky"],
    ["Bills", 0.38, "bg-butter"],
    ["Shopping", 0.22, "bg-lav"],
  ];
  return (
    <div className="space-y-2.5">
      <div className="inline-flex rounded-full bg-ios p-1 text-[12px] font-semibold">
        {["Week", "Month", "Year"].map((t) => (
          <span key={t} className={`rounded-full px-3 py-1 ${t === "Month" ? "bg-white text-ink shadow-sm" : "text-ink2"}`}>
            {t}
          </span>
        ))}
      </div>
      {bars.map(([label, w, c], i) => (
        <div key={label} className="flex items-center gap-3">
          <span className="w-20 text-[13px] text-ink2">{label}</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-ios">
            <motion.div
              className={`h-full rounded-full ${c}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${w * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.08, ease }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Export() {
  return (
    <div className="flex gap-3">
      {[
        { ext: "XLSX", c: "bg-[#e3f6dc] text-[#1d6f42]" },
        { ext: "PDF", c: "bg-rose text-[#b3261e]" },
      ].map((f, i) => (
        <motion.div
          key={f.ext}
          initial={{ opacity: 0, y: 14, rotate: i ? 4 : -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: i ? 3 : -3 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, type: "spring", stiffness: 200, damping: 18 }}
          className="flex h-28 w-24 flex-col justify-between rounded-2xl bg-ios p-3"
        >
          <span className={`self-start rounded-md px-1.5 py-0.5 text-[11px] font-bold ${f.c}`}>{f.ext}</span>
          <span className="text-[10.5px] leading-tight text-ink2">savvo-report-2026-11</span>
        </motion.div>
      ))}
    </div>
  );
}

function Widget() {
  return (
    <div className="w-44 rounded-[26px] bg-mint p-3.5">
      <p className="text-[12px] font-bold text-forest">Savvo</p>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {(["food", "travel", "fuel", "groceries", "bills", "shopping"] as Glyph[]).map((g) => (
          <span key={g} className="grid aspect-square place-items-center rounded-xl bg-white/70 text-forest">
            <CategoryIcon name={g} className="size-4" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Theme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setDark((d) => !d), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <motion.div
      animate={{ backgroundColor: dark ? "#0f1412" : "#f2f2f7" }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl p-4"
    >
      <motion.p animate={{ color: dark ? "#ffffff" : "#1c1c1e" }} className="text-[11px]">
        Spent in December
      </motion.p>
      <motion.p animate={{ color: dark ? "#ffffff" : "#1c1c1e" }} className="text-[26px] font-bold">
        ₹18,729
      </motion.p>
      <motion.div
        animate={{ backgroundColor: dark ? "#1f5a45" : "#a8e6cf" }}
        className="mt-2 h-2 w-2/3 rounded-full"
      />
    </motion.div>
  );
}

function Badges() {
  return (
    <div className="flex items-center gap-3">
      {["🏆", "⚡", "🎯"].map((b, i) => (
        <motion.span
          key={b}
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i, type: "spring", stiffness: 260, damping: 14 }}
          className="grid size-14 place-items-center rounded-2xl bg-butter text-2xl"
          aria-hidden
        >
          {b}
        </motion.span>
      ))}
      <span className="ml-1 rounded-full bg-forest px-3 py-1.5 text-[12px] font-bold text-white">+20 XP</span>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <Eyebrow>Features</Eyebrow>
          <h2 className="mt-3 text-[36px] leading-[1.05] font-extrabold tracking-[-0.025em] text-forest sm:text-[52px]">
            Everything you need. Nothing you have to type.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink2">
            Built like an iPhone app, on Android too: calm, quick and made for one glance a day.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <Reveal className="lg:col-span-4">
            <Tile className="h-full">
              <Categories />
              <Text
                title="Categories that learn from you"
                body="19 built-in categories plus your own. Correct a payee once and every future payment to them lands in the right place."
              />
            </Tile>
          </Reveal>
          <Reveal className="lg:col-span-2" delay={0.05}>
            <Tile className="h-full">
              <QuickAdd />
              <Text title="Paid in cash? Just type it." body='"200 petrol" becomes ₹200 in Fuel, today. Pick yesterday or any date.' />
            </Tile>
          </Reveal>
          <Reveal className="lg:col-span-2">
            <Tile className="h-full">
              <SalaryDay />
              <Text
                title="Months start on payday"
                body="Set your salary day and budgets, nudges, Insights and exports follow your money month."
              />
            </Tile>
          </Reveal>
          <Reveal className="lg:col-span-2" delay={0.05}>
            <Tile className="h-full">
              <InOut />
              <Text title="Money in and out, at a glance" body="Red for out, green for in, and what's left of your income this month." />
            </Tile>
          </Reveal>
          <Reveal className="lg:col-span-2" delay={0.1}>
            <Tile className="h-full">
              <Insights />
              <Text title="Insights by week, month or year" body="See where it went by category, and browse back through earlier months." />
            </Tile>
          </Reveal>
          <Reveal className="lg:col-span-2">
            <Tile className="h-full">
              <Export />
              <Text title="Export to Excel or PDF" body="Last 7 days, this month, a year or custom dates. Made on your phone." />
            </Tile>
          </Reveal>
          <Reveal className="lg:col-span-2" delay={0.05}>
            <Tile className="h-full">
              <Widget />
              <Text title="Quick add from your home screen" body="A widget with your categories: tap one and type the amount." />
            </Tile>
          </Reveal>
          <Reveal className="lg:col-span-2" delay={0.1}>
            <Tile className="h-full">
              <Theme />
              <Text title="Light, dark, and easy on the eyes" body="Follows your phone, or pick one. Red only when you go over budget." />
            </Tile>
          </Reveal>
          <Reveal className="sm:col-span-2 lg:col-span-6">
            <Tile className="h-full sm:flex-row">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <Badges />
                <div className="sm:max-w-md">
                  <h3 className="text-[21px] leading-tight font-bold tracking-[-0.01em] text-forest">
                    Learn it in a minute, with a little fun
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink2">
                    A short guided tour, quests and badges. XP only ever goes up.
                  </p>
                </div>
              </div>
            </Tile>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
