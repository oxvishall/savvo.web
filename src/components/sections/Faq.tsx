"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { Eyebrow, Reveal } from "@/components/ui";
import { site } from "@/lib/site";

const faqs = [
  {
    q: "When can I download Savvo?",
    a: "Soon, on the Play Store for Android. It's being tested with friends first. Watch the GitHub repo's releases to hear the moment it's out.",
  },
  {
    q: "Is it free?",
    a: `Yes. Savvo is free and open source under the ${site.license} license. No account, no sign-up.`,
  },
  {
    q: "Does my data leave my phone?",
    a: "No. Payments are stored only on your phone, phone backups are turned off for Savvo, and nothing is uploaded. The only way data leaves is when you export a report yourself.",
  },
  {
    q: "Why does it need SMS permission?",
    a: "To log payments from your bank's messages without you typing. Savvo reads only business senders (like VM-HDFCBK), never messages from people. You can turn it off any time and still add payments by hand.",
  },
  {
    q: "Which banks does it support?",
    a: "Formats from HDFC Bank, SBI, ICICI Bank, Axis Bank, SBI Card and Paytm are tested, and a generic reader handles many other banks' UPI messages. If yours is missed, open an issue on GitHub with the message, with account numbers and names removed.",
  },
  {
    q: "Does it work on iPhone?",
    a: "Not yet. iPhones don't let apps read SMS, so the iPhone version will use a one-minute Shortcuts setup that forwards bank messages to Savvo. It's on the roadmap.",
  },
  {
    q: "Will moving money between my own accounts count as spending?",
    a: "No. Self transfers, and the credit they cause on your other account, are recognised and left out of your totals.",
  },
  {
    q: "Wasn't this called Nazar?",
    a: "Yes. Same app, new name: Savvo, from “savvy”. Formerly Nazar.",
  },
];

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-forest/10">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[17.5px] font-semibold text-forest sm:text-[19px]"
        >
          {q}
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`grid size-9 shrink-0 place-items-center rounded-full text-xl leading-none transition-colors ${
              open ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-forest/10"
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
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 text-[36px] leading-[1.05] font-extrabold tracking-[-0.025em] text-forest sm:text-[52px]">
            Questions, answered.
          </h2>
          <p className="mt-4 text-[16px] text-ink2">
            Something else?{" "}
            <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer" className="font-semibold text-deep underline-offset-4 hover:underline">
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
