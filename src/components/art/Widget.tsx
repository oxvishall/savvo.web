import type { ReactNode } from "react";
import { City } from "@/components/art/City";
import { SunMoon } from "@/components/art/scenery";
import { CategoryIcon, type Glyph } from "@/components/phone/icons";
import { RupeeFigure } from "@/components/ui";
import { december, TODAY } from "@/lib/city";

/** The street's buttons, as on the real widget. */
export const taps = ["Food", "Auto", "Groceries", "Other"] as const;
export type Tap = (typeof taps)[number];
const glyph: Record<Exclude<Tap, "Other">, Glyph> = { Food: "food", Auto: "travel", Groceries: "groceries" };

const week = december.slice(TODAY - 6, TODAY + 1);

/** An amount with the eye that hides it. Hidden, it's dots, and the dots say nothing about how long it was. */
function Amount({
  label,
  value,
  hidden,
  onHide,
  size,
}: {
  label: string;
  value: number;
  hidden: boolean;
  onHide: () => void;
  size: string;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onHide}
        aria-pressed={hidden}
        aria-label={hidden ? "Show the amounts" : "Hide the amounts"}
        className="relative -my-3.5 flex items-center gap-[.45em] py-3.5 font-semibold text-onsky2"
      >
        {label}
        <svg
          viewBox="0 0 24 24"
          className="size-[1.35em]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3" />
          {hidden && <path d="M4 20 20 4" strokeLinecap="round" />}
        </svg>
      </button>
      <div className={`mt-[.18em] flex h-[1.04em] items-center ${size}`}>
        {hidden ? (
          <span className="flex gap-[.2em]" role="img" aria-label="Hidden">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="size-[.24em] rounded-full bg-onsky" />
            ))}
          </span>
        ) : (
          <RupeeFigure value={value} />
        )}
      </div>
    </>
  );
}

/** A widget's shape: its sky, and the street along the bottom. Sized by its own width, so it's exact at any size. */
function Frame({ ratio, street, children }: { ratio: string; street: ReactNode; children: ReactNode }) {
  return (
    <div className="[container-type:inline-size]">
      <div className={`on-sky flex flex-col overflow-hidden bg-sky text-onsky ${ratio}`}>
        <div className="relative flex-1">{children}</div>
        {street}
      </div>
    </div>
  );
}

/** The wide widget: the month as Home draws it, and four one-tap buttons on the street. */
export function MonthWidget({
  spent,
  hidden,
  onHide,
  picked,
  onPick,
}: {
  spent: number;
  hidden: boolean;
  onHide: () => void;
  picked: Tap | null;
  onPick: (tap: Tap) => void;
}) {
  return (
    <Frame
      ratio="aspect-[700/366] rounded-[8cqw]"
      street={
        <div className="grid h-[16.4cqw] grid-cols-4 bg-street text-[3.5cqw] font-semibold text-onstreet">
          {taps.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onPick(t)}
              aria-pressed={picked === t}
              className={`flex flex-col items-center justify-center gap-[1cqw] transition-colors ${
                t === "Other" ? "text-[#ffe9a0]" : ""
              } ${picked === t ? "bg-white/12" : "hover:bg-white/6"}`}
            >
              {t === "Other" ? (
                <svg viewBox="0 0 24 24" className="size-[4.8cqw]" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                  <path d="M12 4v16M4 12h16" strokeLinecap="round" />
                </svg>
              ) : (
                <CategoryIcon name={glyph[t]} className="size-[4.8cqw]" />
              )}
              {t}
            </button>
          ))}
        </div>
      }
    >
      <SunMoon className="absolute top-[6.4cqw] right-[10.4cqw] size-[8.4cqw]" />
      <div className="absolute inset-x-0 bottom-0 h-[16.4cqw]" data-city>
        <City slot={12.6} height={64} />
      </div>
      <div className="absolute top-[4.2cqw] left-[5cqw] text-[3.6cqw]">
        <Amount label="Spent in December" value={spent} hidden={hidden} onHide={onHide} size="text-[10.6cqw]" />
      </div>
    </Frame>
  );
}

/** The small widget: today, the last seven days and one button. */
export function TodayWidget({ hidden, onHide, onAdd }: { hidden: boolean; onHide: () => void; onAdd: () => void }) {
  return (
    <Frame
      ratio="aspect-square rounded-[16cqw]"
      street={
        <button
          type="button"
          onClick={onAdd}
          className="flex h-[27cqw] items-center justify-center gap-[3cqw] bg-street text-[8cqw] font-semibold text-[#ffe9a0]"
        >
          <svg viewBox="0 0 24 24" className="size-[10cqw]" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M12 4v16M4 12h16" strokeLinecap="round" />
          </svg>
          Add
        </button>
      }
    >
      <SunMoon className="absolute top-[13cqw] right-[10cqw] size-[13cqw]" />
      <div className="absolute inset-x-0 bottom-0 h-[25cqw]">
        <City days={week} today={6} slot={24} height={42} />
      </div>
      <div className="absolute top-[9cqw] left-[10cqw] text-[7.6cqw]">
        <Amount label="Today" value={december[TODAY].spent} hidden={hidden} onHide={onHide} size="text-[19cqw]" />
      </div>
    </Frame>
  );
}
