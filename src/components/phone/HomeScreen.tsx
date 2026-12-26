import { City } from "@/components/art/City";
import { Shop, SunMoon } from "@/components/art/scenery";
import { Mark } from "@/components/brand/Mark";
import { RupeeFigure } from "@/components/ui";
import { december, rupees, TODAY } from "@/lib/city";

const BUDGET = 40000;
const INCOME = 60000;

/** The app's Home: the month as a skyline, what's left, and what Savvo noticed. `today` is today's spending so far. */
export function HomeScreen({ spent, today, payments }: { spent: number; today: number; payments: number }) {
  const days = december.map((d, i) => (i === TODAY ? { spent: today, payments } : d));
  return (
    <div className="absolute inset-0 bg-page text-ink">
      <div className="on-sky relative bg-sky px-4 pt-[42px] text-onsky">
        <div className="flex items-center justify-between text-[12.5px] font-semibold">
          <span>December</span>
          <span className="flex items-center gap-2.5">
            390 XP <Mark size={22} />
          </span>
        </div>
        <p className="mt-3 text-[12.5px] text-onsky2">Spent so far</p>
        <RupeeFigure value={spent} className="-ml-px text-[58px] tracking-[-0.04em]" />
        <p className="mt-0.5 text-[12.5px] font-medium">
          {rupees(today)} today, in {payments} payments
        </p>
        <div className="relative -mx-4 mt-3 h-[134px]">
          <SunMoon className="absolute top-0 right-4 size-8" />
          <City days={days} slot={9.74} height={134} className="absolute inset-0" />
        </div>
      </div>

      <div className="grid grid-cols-2 border-b border-rule">
        {[
          { label: "Left in your budget", v: BUDGET - spent, of: BUDGET },
          { label: "Left from your income", v: INCOME - spent, of: INCOME },
        ].map((x, i) => (
          <div key={x.label} className={`px-4 pt-3 ${i ? "border-l border-rule" : ""}`}>
            <p className="text-[10.5px] text-ink2">{x.label}</p>
            <RupeeFigure value={x.v} className="text-[23px]" />
            <div
              className="mt-2 h-[2px] bg-deep transition-[width] duration-700"
              style={{ width: `${(100 * x.v) / x.of}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mx-4 flex items-center justify-between border-b border-rule py-2.5 text-[13px]">
        <span>Money in</span>
        <span className="font-semibold text-deep">+₹500</span>
      </div>
      <p className="display mx-4 mt-3 text-[18px]">Savvo noticed</p>
      <div className="peach scene mx-4 mt-2 overflow-hidden rounded-t-[12px]">
        <svg viewBox="0 20 318 128" className="block w-full" aria-hidden>
          <Shop cx={85} g={148} s={0.67} sells="travel" />
          <Shop cx={232} g={148} sells="travel" />
        </svg>
      </div>
      <TabBar />
    </div>
  );
}

const tabs: [string, string][] = [
  ["Home", "M12 3 2.5 11H5v9h5v-6h4v6h5v-9h2.5L12 3z"],
  ["Activity", "M4 6h2v2H4zm4 0h12v2H8zM4 11h2v2H4zm4 0h12v2H8zM4 16h2v2H4zm4 0h12v2H8z"],
  ["", ""],
  ["Insights", "M3 13h4.5v7H3zm6.7-5h4.6v12H9.7zM16.5 4H21v16h-4.5z"],
  [
    "Settings",
    "M4 7h9.2a3 3 0 0 1 5.6 0H20v2h-1.2a3 3 0 0 1-5.6 0H4zm0 8h1.2a3 3 0 0 1 5.6 0H20v2h-9.2a3 3 0 0 1-5.6 0H4z",
  ],
];

function TabBar() {
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 grid h-[74px] grid-cols-5 border-t border-rule bg-page px-1 pt-2">
      {tabs.map(([name, d], i) =>
        name ? (
          <span
            key={name}
            className={`flex flex-col items-center gap-0.5 text-[9.5px] font-medium ${i ? "text-ink2" : "text-deep"}`}
          >
            <svg viewBox="0 0 24 24" className="size-[21px]" fill="currentColor" aria-hidden>
              <path d={d} />
            </svg>
            {name}
          </span>
        ) : (
          <span key="add" className="mx-auto grid size-[42px] place-items-center rounded-full bg-deep text-deep-fg">
            <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        ),
      )}
    </div>
  );
}
