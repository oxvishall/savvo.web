"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { ease, Reveal } from "@/components/ui";
import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-rule">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex min-h-[72px] w-full items-center justify-between gap-6 py-4 text-left text-[19px] leading-snug font-medium lg:text-[21px]"
        >
          {q}
          <motion.svg
            viewBox="0 0 24 24"
            className="size-6 shrink-0 text-deep"
            stroke="currentColor"
            strokeWidth="1.6"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25, ease }}
            aria-hidden
          >
            <path d="M12 4v16M4 12h16" />
          </motion.svg>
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
            transition={{ duration: 0.32, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-[38em] pb-7 text-[17px] leading-[1.6] text-ink2">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-page py-24 lg:py-40">
      <div className="wrap grid gap-x-[7vw] gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="lg:sticky lg:top-[16svh] lg:self-start">
          <h2 className="display h2">Questions</h2>
          <p className="lead mt-5 text-ink2">
            Something else?{" "}
            <a
              href="/support"
              className="font-medium text-deep underline decoration-1 underline-offset-[5px] hover:decoration-2"
            >
              Write to us
            </a>
            .
          </p>
        </Reveal>
        <div className="border-t border-rule">
          {faqs.map((f, i) => (
            <Item key={f.q} {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
      <p className="sr-only">{site.fullName}</p>
    </section>
  );
}
