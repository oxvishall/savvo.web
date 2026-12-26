import { useId, type ReactNode } from "react";
import { categoryPath, type Glyph } from "@/components/phone/icons";

/*
 * The app's flat street furniture (lib/widgets/flat_pen.dart and nudge_scene.dart), as SVG pieces. They take their
 * colours from the scene they stand in (.peach, .mint, .butter, .lavender) and stand on `g`, the ground line.
 */
const c = {
  bg: "var(--s-bg)",
  ink: "var(--s-ink)",
  far: "var(--s-far)",
  near: "var(--s-near)",
  deep: "var(--s-deep)",
  light: "var(--s-light)",
  accent: "var(--s-accent)",
  lit: "var(--s-lit)",
};

/** The sun by day and the moon at night, `r` in the units of its own 100 × 100 box. */
export function SunMoon({ className = "" }: { className?: string }) {
  const id = `moon-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <mask id={id}>
        <circle cx="50" cy="50" r="50" fill="#fff" />
        <circle cx="72.5" cy="39" r="43" fill="#000" className="hidden dark:block" />
      </mask>
      <circle cx="50" cy="50" r="50" fill="var(--color-sun)" mask={`url(#${id})`} />
    </svg>
  );
}

/** A category's sign, centred on x, y. */
export function Sign({
  name,
  x,
  y,
  size,
  fill = c.lit,
}: {
  name: Glyph;
  x: number;
  y: number;
  size: number;
  fill?: string;
}) {
  return (
    <svg x={x - size / 2} y={y - size / 2} width={size} height={size} viewBox="0 0 24 24">
      <path d={categoryPath(name)} fill={fill} />
    </svg>
  );
}

/** A flat-roofed building. */
export function Building({
  x,
  g,
  w,
  h,
  wall = c.far,
  win = c.near,
}: {
  x: number;
  g: number;
  w: number;
  h: number;
  wall?: string;
  win?: string;
}) {
  const ww = 5.5;
  const wh = 8;
  const gx = 6;
  const cols = Math.max(1, Math.floor((w - gx) / (ww + gx)));
  const pad = (w - cols * ww - (cols - 1) * gx) / 2;
  const windows: ReactNode[] = [];
  for (let y = 10; y + wh + 5 <= h; y += wh + 9)
    for (let i = 0; i < cols; i++)
      windows.push(
        <rect key={`${y}-${i}`} x={x + pad + i * (ww + gx)} y={g - h + y} width={ww} height={wh} fill={win} />,
      );
  return (
    <g>
      <rect x={x} y={g - h} width={w} height={h} fill={wall} />
      {windows}
    </g>
  );
}

export function Cloud({ x, y, s = 1, fill = c.far }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <circle cx="10" cy="10" r="10" />
      <circle cx="24" cy="6" r="14" />
      <circle cx="40" cy="11" r="9" />
      <rect x="10" y="10" width="30" height="10" />
    </g>
  );
}

export function Tree({ x, g, s = 1 }: { x: number; g: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${g}) scale(${s})`}>
      <rect x="-2.5" y="-34" width="5" height="34" fill={c.deep} />
      <circle cx="-13" cy="-42" r="15" fill={c.accent} />
      <circle cx="13" cy="-44" r="15" fill={c.accent} />
      <circle cx="0" cy="-58" r="19" fill={c.accent} />
      <circle cx="6" cy="-62" r="6" fill={c.near} />
    </g>
  );
}

/** A glass of cutting chai. */
export function Chai({ x, y, s = 1, fill = c.deep }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9-15H9L6.5 0h-13z" fill={fill} />
      <path d="M-4-19q-3-4 0-8M4-19q-3-4 0-8" fill="none" stroke={c.near} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** A shop with a striped awning; `s` scales it, and what it sells is on the sign and in the window. */
export function Shop({
  cx,
  g,
  s = 1,
  sells,
  on = true,
}: {
  cx: number;
  g: number;
  s?: number;
  sells: Glyph;
  on?: boolean;
}) {
  const w = 146 * s;
  const h = 130 * s;
  const left = cx - w / 2;
  const top = g - h;
  const signH = h * 0.2;
  const awnY = top + signH;
  const awnH = h * 0.15;
  const winX = left + w * 0.1;
  const winW = w * 0.46;
  const winY = awnY + awnH * 1.95;
  const winH = h * 0.27;
  const n = 9;
  const aw = w + 10 * s;
  const sw = aw / n;
  const ax = cx - aw / 2;
  const strong = on ? c.accent : c.near;
  const dark = on ? c.deep : c.near;
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} fill={on ? c.light : c.far} />
      <rect x={left} y={top} width={w} height={signH} fill={dark} />
      <rect x={left + w * 0.035} y={awnY + awnH} width={w * 0.93} height={g - awnY - awnH} fill={on ? c.near : c.far} />
      <rect x={left + w * 0.64} y={awnY + awnH} width={w * 0.25} height={g - awnY - awnH} fill={dark} />
      <rect
        x={left + w * 0.765 - 0.8}
        y={awnY + awnH}
        width={1.6}
        height={g - awnY - awnH}
        fill={on ? c.near : c.far}
      />
      <Sign name={sells} x={cx} y={top + signH / 2} size={signH * 0.8} fill={on ? c.lit : c.far} />
      <rect x={winX} y={winY} width={winW} height={winH} fill={on ? c.light : c.bg} />
      <Sign name={sells} x={winX + winW / 2} y={winY + winH / 2} size={winH * 0.76} fill={strong} />
      <rect x={winX - w * 0.02} y={winY + winH} width={winW + w * 0.04} height={h * 0.04} fill={dark} />
      {Array.from({ length: n }, (_, i) => {
        const x = ax + i * sw;
        return (
          <path
            key={i}
            d={`M${x} ${awnY}h${sw + 0.3}v${awnH}a${sw / 2} ${sw / 2} 0 0 1 ${-sw} 0z`}
            fill={i % 2 === 0 ? strong : on ? c.light : c.far}
          />
        );
      })}
    </g>
  );
}

/** A rooftop water tank on its stand, filled to `share`. Its base is at `g`; 104 wide, 121 tall. */
export function Tank({ x, g, share, className }: { x: number; g: number; share: number; className?: string }) {
  const id = `tank-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const w = 104;
  const h = 96;
  const base = g - 25;
  const top = base - h;
  const water = top + h * (1 - share);
  return (
    <g className={className}>
      <path
        d={`M${x + 12} ${g}V${base}L${x + w - 12} ${g}M${x + w - 12} ${g}V${base}L${x + 12} ${g}`}
        stroke={c.deep}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x={x - 5} y={base - 3} width={w + 10} height="6" fill={c.deep} />
      <clipPath id={id}>
        <rect x={x} y={top} width={w} height={h} rx="12" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={top} width={w} height={h} fill={c.light} />
        <path d={`M${x} ${water}q13-6 26 0t26 0 26 0 26 0V${base}H${x}z`} fill={c.accent} />
        {[1, 2, 3].map((i) => (
          <rect key={i} x={x} y={top + (h * i) / 4 - 1} width={w} height="2" fill={c.deep} opacity=".16" />
        ))}
      </g>
      <rect x={x + w / 2 - 20} y={top - 9} width="40" height="11" rx="4" fill={c.deep} />
    </g>
  );
}

/** One brick for each small payment, with a glass of chai on top. */
export function Bricks({ cx, g, count }: { cx: number; g: number; count: number }) {
  let base = 1;
  while ((base * (base + 1)) / 2 < count) base++;
  const rows: number[] = [];
  for (let left = count, k = base; left > 0; left -= k, k--) rows.push(Math.min(left, k));
  const h = Math.min(15, 112 / rows.length - 2);
  const tones = [c.accent, c.light, c.near, c.deep];
  return (
    <g>
      {rows.flatMap((size, row) =>
        Array.from({ length: size }, (_, i) => (
          <rect
            key={`${row}-${i}`}
            x={cx - (size * 26 - 2) / 2 + i * 26}
            y={g - (row + 1) * (h + 2) + 2}
            width="24"
            height={h}
            rx="2"
            fill={tones[(i + row * 3) % 4]}
          />
        )),
      )}
      <Chai x={cx} y={g - rows.length * (h + 2)} />
    </g>
  );
}

/** A chai stall on wheels: awning, kettle, glasses and the price. */
export function ChaiStall({ x, g }: { x: number; g: number }) {
  const n = 9;
  const sw = 22;
  return (
    <g transform={`translate(${x} ${g})`}>
      <rect x="14" y="-168" width="6" height="150" fill={c.deep} />
      <rect x="184" y="-168" width="6" height="150" fill={c.deep} />
      <rect x="8" y="-78" width="188" height="58" fill={c.near} />
      <rect x="0" y="-86" width="204" height="10" fill={c.deep} />
      <rect x="24" y="-64" width="156" height="32" fill={c.light} />
      <text
        x="102"
        y="-42"
        textAnchor="middle"
        fontSize="19"
        fill={c.deep}
        style={{ fontFamily: "var(--font-display)" }}
      >
        Chai ₹20
      </text>
      {/* Kettle */}
      <path d="M40-90c-4-12-1-30 20-30s24 18 20 30z" fill={c.accent} />
      <path d="M79-108l15-12 4 4-14 18z" fill={c.accent} />
      <path d="M46-118c2-16 26-16 28 0" fill="none" stroke={c.deep} strokeWidth="4" strokeLinecap="round" />
      <rect x="52" y="-125" width="16" height="6" rx="2" fill={c.deep} />
      <rect x="38" y="-91" width="44" height="5" fill={c.deep} />
      <Chai x={122} y={-86} s={1.05} fill={c.light} />
      <Chai x={148} y={-86} s={1.05} fill={c.light} />
      <Chai x={174} y={-86} s={1.05} fill={c.light} />
      {/* Awning */}
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${3 + i * sw}-186h${sw + 0.3}v26a${sw / 2} ${sw / 2} 0 0 1-${sw} 0z`}
          fill={i % 2 === 0 ? c.accent : c.light}
        />
      ))}
      <rect x="0" y="-192" width="204" height="8" fill={c.deep} />
      {[44, 160].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="-17" r="17" fill={c.deep} />
          <circle cx={cx} cy="-17" r="7" fill={c.light} />
        </g>
      ))}
    </g>
  );
}

/** An auto-rickshaw facing right, 196 wide. */
export function Auto({ x, g }: { x: number; g: number }) {
  return (
    <g transform={`translate(${x} ${g})`}>
      <path d="M10-24V-74h132l34 26c10 7 14 16 14 24z" fill={c.accent} />
      <path d="M10-74c0-30 14-46 40-46h62c14 0 22 6 27 18l11 28z" fill={c.deep} />
      <path d="M118-108h-6v34h28l-8-22c-3-8-6-12-14-12z" fill={c.light} />
      <rect x="40" y="-104" width="60" height="52" fill={c.bg} />
      <rect x="40" y="-62" width="60" height="38" fill={c.near} />
      <rect x="66" y="-120" width="5" height="96" fill={c.deep} />
      <rect x="10" y="-46" width="160" height="6" fill={c.light} />
      <circle cx="180" cy="-40" r="6" fill={c.lit} />
      <path d="M150-24c2-14 12-20 22-20" fill="none" stroke={c.deep} strokeWidth="5" />
      {[42, 164].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="-17" r="17" fill={c.deep} />
          <circle cx={cx} cy="-17" r="7" fill={c.light} />
        </g>
      ))}
    </g>
  );
}

/** A pillar box, 78 wide. */
export function PostBox({ x, g }: { x: number; g: number }) {
  return (
    <g transform={`translate(${x} ${g})`}>
      <rect x="-4" y="-12" width="86" height="12" fill={c.deep} />
      <rect x="4" y="-132" width="70" height="120" fill={c.accent} />
      <path d="M-2-132c0-24 18-34 41-34s41 10 41 34z" fill={c.accent} />
      <rect x="-4" y="-136" width="86" height="9" fill={c.deep} />
      <rect x="18" y="-112" width="42" height="8" rx="2" fill={c.deep} />
      <rect x="18" y="-92" width="42" height="40" fill={c.light} />
      <path d="M24-82h30M24-73h30M24-64h20" stroke={c.near} strokeWidth="3" />
    </g>
  );
}

/** An envelope with a line of text on it. */
export function Envelope({ x, y, w = 124, children }: { x: number; y: number; w?: number; children: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height="66" rx="3" fill={c.light} />
      <path
        d={`M2 3l${w / 2 - 2} 30L${w - 2} 3`}
        fill="none"
        stroke={c.near}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text x={w / 2} y="54" textAnchor="middle" fontSize="13" fontWeight="600" fill={c.deep}>
        {children}
      </text>
    </g>
  );
}

export { c as sceneColors };
