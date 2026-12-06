"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui";
import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";


function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[17.5px] font-semibold text-heading sm:text-[19px]"
        >
          {q}
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`grid size-9 shrink-0 place-items-center rounded-full text-xl leading-none transition-colors ${
              open ? "bg-btn text-btn-fg" : "bg-surface text-heading ring-1 ring-line"
            }`}
            aria-hidden
          >
            +
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-ink2">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <h2 className="text-[36px] leading-[1.05] font-extrabold tracking-[-0.025em] text-heading sm:text-[52px]">
            Questions
          </h2>
          <p className="mt-4 text-[16px] text-ink2">
            Something else?{" "}
            <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline-offset-4 hover:underline">
              Ask on GitHub
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          {faqs.map((f, i) => (
            <Item key={f.q} {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
