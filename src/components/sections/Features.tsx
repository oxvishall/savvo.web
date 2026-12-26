"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Bricks, Building, Shop, Tank, Cloud, sceneColors as c } from "@/components/art/scenery";
import { CategoryIcon, categoryColor, type Glyph } from "@/components/phone/icons";
import { ease, Reveal, RupeeFigure } from "@/components/ui";
import { rupees } from "@/lib/city";
import { TryQuickAdd } from "./TryQuickAdd";

// The same made-up December as the hero.
const spent: [string, Glyph, number][] = [
  ["Groceries", "groceries", 5920],
  ["Travel", "travel", 4926],
  ["Fuel", "fuel", 4632],
  ["Bills", "bills", 3581],
  ["Food", "food", 3393],
  ["Fun", "fun", 2688],
  ["Health", "health", 2358],
  ["Shopping", "shopping", 1499],
];

/** The app's Insights, at the size of the page. */
function Insights() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <div>
          <p className="text-[17px] text-ink2">Spent in December</p>
          <RupeeFigure value={28997} className="text-[clamp(56px,6.4vw,100px)]" />
        </div>
        <p className="pb-3 text-[17px] font-medium text-deep">₹9,859 less than November</p>
      </div>
      <ul className="mt-6 border-t border-rule">
        {spent.map(([name, glyph, v], i) => (
          <li key={name} className="border-b border-rule pt-3 lg:pt-3.5">
            <div className="flex items-center gap-3.5 text-[18px] font-medium">
              <span style={{ color: categoryColor[glyph] }}>
                <CategoryIcon name={glyph} className="size-[23px]" />
              </span>
              <span className="flex-1">{name}</span>
              <span className="nums">{rupees(v)}</span>
            </div>
            <motion.div
              className="mt-2.5 -mb-px h-[4px] origin-left"
              style={{ width: `${(100 * v) / spent[0][2]}%`, background: categoryColor[glyph] }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 0.9, delay: i * 0.05, ease }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Four of the app's "Savvo noticed" cards, in its own words; the pictures are drawn to scale from the figures. */
const noticed: { hue: string; title: string; body: string; street: ReactNode; art: ReactNode }[] = [
  {
    hue: "peach",
    title: "Travel is up 124% vs November",
    body: "₹2,732 more than by this time in November, mostly Uber.",
    street: (
      <>
        <span>By 26 Nov ₹2,194</span>
        <span className="text-[#ffe9a0]">Now ₹4,926</span>
      </>
    ),
    art: (
      <>
        <Cloud x={24} y={22} s={0.9} />
        <Cloud x={118} y={8} s={0.7} />
        <Shop cx={85} g={150} s={0.67} sells="travel" />
        <Shop cx={232} g={150} sells="travel" />
      </>
    ),
  },
  {
    hue: "mint",
    title: "52% of your income is still yours",
    body: "Moving part of the ₹31,003 into savings now makes it stick.",
    street: <span className="mx-auto text-[#ffe9a0]">₹31,003 of ₹60,000</span>,
    art: (
      <>
        <circle cx="46" cy="40" r="15" fill={c.lit} />
        <Building x={0} g={150} w={58} h={52} />
        <Building x={262} g={150} w={56} h={74} />
        <Tank x={107} g={150} share={0.52} />
        <text x="226" y="90" fontSize="17" fontWeight="600" fill={c.ink}>
          52%
        </text>
      </>
    ),
  },
  {
    hue: "butter",
    title: "Small things add up",
    body: "34 payments under ₹200 came to ₹3,460 this month. Chai, snacks and autos are the usual suspects.",
    street: <span className="mx-auto">34 small payments</span>,
    art: (
      <>
        <Building x={0} g={150} w={48} h={58} />
        <Building x={268} g={150} w={50} h={80} />
        <Bricks cx={159} g={150} count={34} />
      </>
    ),
  },
  {
    hue: "lavender",
    title: "Weekends cost you 2.1× more",
    body: "₹1,740 a weekend day vs ₹830 on weekdays, over the last 4 weeks.",
    street: (
      <>
        {"MTWTFSS".split("").map((d, i) => (
          <span key={i} className={i > 4 ? "text-[#ffe9a0]" : ""}>
            {d}
          </span>
        ))}
      </>
    ),
    art: (
      <>
        <circle cx="38" cy="34" r="15" fill={c.lit} />
        {[52, 60, 44, 66, 72, 118, 129].map((h, i) => (
          <Building
            key={i}
            x={19 + i * 40.6}
            g={150}
            w={35}
            h={h}
            wall={i > 4 ? c.accent : c.near}
            win={i > 4 ? c.lit : c.bg}
          />
        ))}
      </>
    ),
  },
];

const more: [string, string][] = [
  ["Categories that learn", "19 to start with, plus your own. Correct a payee once and it sticks."],
  ["Months that start on payday", "Set your salary day, and budgets, Insights and exports follow it."],
  ["A note when it’s saved", "One quiet notification a few minutes after you pay, even with Savvo closed."],
  ["An evening reminder", "Any small payments today? You choose the time, or turn it off."],
  ["Money in, kept apart", "Salary and refunds never mix with spending. Transfers to yourself don’t count."],
  ["Excel and PDF", "Last week, this month, a year or your own dates. Made on your phone."],
  ["A home screen widget", "Tap a category, type the amount, done."],
  ["XP as you go", "Logging payments earns XP, and XP opens new features. It never goes down."],
];

export function Features() {
  return (
    <section id="features" className="bg-page pt-28 lg:pt-44">
      <div className="wrap grid gap-x-[7vw] gap-y-12 lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="lg:sticky lg:top-[16svh] lg:self-start">
          <h2 className="display h2">See where it went</h2>
          <p className="lead mt-5 max-w-[26em] text-ink2">
            By week, month or year, next to the one before. Tap a category for every payment in it.
          </p>
        </Reveal>
        <Insights />
      </div>

      <div className="pt-28 lg:pt-44">
        <Reveal className="wrap grid items-end gap-x-[7vw] gap-y-5 lg:grid-cols-[1.7fr_1fr]">
          <h2 className="display h2">Savvo notices, and tells you kindly</h2>
          <p className="lead max-w-[24em] text-ink2">
            Each picture is drawn from your own numbers, so you get the point before you read it.
          </p>
        </Reveal>
        <Reveal
          className="no-bar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(var(--edge),calc((100vw-1520px)/2+var(--edge)))] lg:mt-14 lg:gap-5"
          tabIndex={0}
          role="group"
          aria-label="Examples of what Savvo notices"
        >
          {noticed.map((n) => (
            <article
              key={n.title}
              className={`scene ${n.hue} flex w-[78vw] max-w-[360px] shrink-0 snap-center flex-col overflow-hidden rounded-[22px] lg:w-auto lg:max-w-none lg:flex-1 lg:shrink lg:basis-0`}
            >
              <svg viewBox="0 0 318 150" className="block w-full" aria-hidden>
                {n.art}
              </svg>
              <p
                className="flex justify-around bg-[var(--s-deep)] px-3 py-2 text-[14px] font-semibold text-[#fffbea]"
                aria-hidden
              >
                {n.street}
              </p>
              <div className="px-6 pt-5 pb-7">
                <h3 className="display text-[27px] leading-[1.14]">{n.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.45] text-[var(--s-ink2)]">{n.body}</p>
              </div>
            </article>
          ))}
        </Reveal>
      </div>

      <div className="wrap grid items-end gap-x-[7vw] gap-y-10 pt-28 lg:grid-cols-[1fr_1.35fr] lg:pt-44">
        <Reveal>
          <h2 className="display h2">Paid in cash? Just type it</h2>
          <p className="lead mt-5 max-w-[26em] text-ink2">
            Say it the way you’d tell a friend. Savvo works out the rest.
          </p>
        </Reveal>
        <TryQuickAdd />
      </div>

      <div className="wrap pt-28 lg:pt-44">
        <Reveal>
          <h2 className="display h2">And the rest of it</h2>
        </Reveal>
        <dl className="mt-10 grid border-t border-rule sm:grid-cols-2 sm:gap-x-[5vw] lg:mt-14 lg:grid-cols-4 lg:gap-x-[3vw]">
          {more.map(([title, body]) => (
            <div key={title} className="border-b border-rule py-6 lg:py-8">
              <dt className="display text-[24px] leading-[1.2]">{title}</dt>
              <dd className="mt-2 max-w-[30em] text-[17px] leading-[1.5] text-ink2">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
