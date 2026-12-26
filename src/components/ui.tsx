"use client";

import { motion, useReducedMotion, useSpring, useTransform, type HTMLMotionProps } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { site } from "@/lib/site";

export const ease = [0.33, 1, 0.68, 1] as const;

/** Lifts its children in the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  ...rest
}: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      {...rest}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

const solid = {
  /** On the sky and on the page. */
  strong: "bg-onsky text-sky dark:bg-[#a8e6cf] dark:text-[#0f3d2e]",
  /** On the night and the street. */
  light: "bg-[#a8e6cf] text-[#0b3527]",
};

/** The one solid button. */
export function Action({
  href,
  children,
  tone = "strong",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof solid;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-[13px] px-7 text-[17px] font-semibold transition-transform duration-200 ease-[var(--ease-out-cubic)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] ${solid[tone]} ${className}`}
    >
      {children}
    </a>
  );
}

/** A quiet second choice: underlined words. */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-[54px] items-center text-[17px] font-semibold underline decoration-1 underline-offset-[6px] hover:decoration-2 ${className}`}
    >
      {children}
    </a>
  );
}

/** What the main button does: the Play Store once Savvo is out, until then the repo's releases. */
export function GetSavvo({ tone, className }: { tone?: keyof typeof solid; className?: string }) {
  return (
    <Action href={site.launched ? site.playUrl : site.releases} tone={tone} className={className}>
      {site.launched ? "Get it on Google Play" : "Get notified at launch"}
    </Action>
  );
}

const digits = (n: number) => Math.round(n).toLocaleString("en-IN");

/** A big amount as the app sets it: Tenor Sans, with a smaller, raised ₹. Rolls to a new value. */
export function RupeeFigure({ value, className = "" }: { value: number; className?: string }) {
  // Settles exactly: its usual stopping point is half a rupee away, which can round to the wrong one.
  const spring = useSpring(value, { stiffness: 90, damping: 20, restDelta: 0.01, restSpeed: 0.01 });
  const text = useTransform(spring, digits);
  useEffect(() => spring.set(value), [spring, value]);
  return (
    <span className={`display inline-flex items-start whitespace-nowrap ${className}`}>
      <span className="mt-[.13em] mr-[.05em] font-sans text-[.5em] leading-none font-normal">₹</span>
      {Number.isInteger(value) ? (
        <motion.span>{text}</motion.span>
      ) : (
        // Paise are shown as they are, never rounded away.
        <span>{value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
      )}
    </span>
  );
}
