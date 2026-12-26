import { december, heightsOf, TODAY, type Day } from "@/lib/city";

/**
 * The month as a skyline, as on the app's Home: each day a building as tall as what was spent, each window a
 * payment. Fills its box; windows are cut out of the walls, so it needs the sky colour behind it. `slot` is a day's
 * width in drawing units, which sets how big the windows are for the size it's shown at.
 */
export function City({
  days = december,
  today = TODAY,
  lit = today,
  slot = 48,
  height = 300,
  rise = false,
  className = "",
}: {
  days?: Day[];
  today?: number;
  /** The building being looked at; null for none. */
  lit?: number | null;
  slot?: number;
  height?: number;
  /** Buildings come up one after another when it first shows. */
  rise?: boolean;
  className?: string;
}) {
  const w = slot * 0.2;
  const h = slot * 0.34;
  const gap = slot * 0.11;
  const floor = slot * 0.6;
  const smallest = slot * 0.95;
  const wall = slot * (slot > 20 ? 0.95 : 0.9);
  return (
    <svg
      viewBox={`0 0 ${slot * days.length} ${height}`}
      preserveAspectRatio="none"
      className={`block h-full w-full overflow-visible ${rise ? "rise" : ""} ${className}`}
      aria-hidden
    >
      {heightsOf(days).map((share, i) => {
        const x = i * slot;
        const tall = share === 0 ? slot * 0.12 : smallest * Math.min(1, share * 8) + share * (height - smallest);
        const top = height - tall;
        const on = i === lit;
        const left = x + (wall - 2 * w - gap) / 2;
        const windows = [];
        for (let n = 0; n < days[i].payments; n++) {
          const y = top + slot * 0.3 + Math.floor(n / 2) * floor;
          if (y + h > height - 3) break;
          windows.push(
            <rect
              key={n}
              x={left + (n % 2) * (w + gap)}
              y={y}
              width={w}
              height={h}
              className="day-window"
              fill={on ? "var(--color-winlit)" : "var(--color-sky)"}
            />,
          );
        }
        return (
          <g key={i} className="day" style={{ ["--i" as string]: i }}>
            <rect
              x={x}
              y={top}
              width={i > today ? slot : wall}
              height={tall}
              className="day-wall"
              fill={on ? "var(--color-bldlit)" : "var(--color-bld)"}
              opacity={i > today ? 0.55 : 1}
            />
            {windows}
          </g>
        );
      })}
    </svg>
  );
}
