"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

/** Same geometry as branding/logo/savvo-mark.svg in the app repo (64×64 design space). */
const TOP = "M6.165 34.928L24.598 43.343 53.578 17.496A26 26 0 0 0 6.165 34.928Z";
const BOTTOM = "M7.409 40.443L25.402 48.657 55.804 21.542A26 26 0 1 1 7.409 40.443Z";

const variants = {
  light: { top: "var(--color-mint)", bottom: "var(--color-deep)" },
  onMint: { top: "#FFFFFF", bottom: "var(--color-deep)" },
  dark: { top: "#1F5A45", bottom: "var(--color-mint)" },
} as const;

type Props = {
  size?: number;
  variant?: keyof typeof variants;
  /** Play the dip-and-rise when it scrolls into view (once) and on hover. */
  animate?: boolean;
  className?: string;
};

/**
 * The rising tick: a coin cut by one line that dips and climbs. With `animate`, the lower half dips and
 * springs back up, like the app's launch logo.
 */
export function Mark({ size = 40, variant = "light", animate = false, className }: Props) {
  const reduce = useReducedMotion();
  const c = variants[variant];
  const dip = animate && !reduce;
  const clip = `coin-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Savvo logo"
      className={className}
      initial="rest"
      whileInView={dip ? "dip" : undefined}
      whileHover={dip ? "dip" : undefined}
      viewport={{ once: true, amount: 0.8 }}
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="32" cy="32" r="26" />
        </clipPath>
      </defs>
      <path d={TOP} fill={c.top} />
      <g clipPath={`url(#${clip})`}>
        <motion.path
          d={BOTTOM}
          fill={c.bottom}
          variants={{
            rest: { y: 0 },
            dip: { y: [0, 8, 0], transition: { duration: 0.7, times: [0, 0.3, 1], ease: ["easeInOut", "backOut"] } },
          }}
        />
      </g>
    </motion.svg>
  );
}
