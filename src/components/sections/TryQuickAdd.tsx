"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CategoryIcon, categoryColor } from "@/components/phone/icons";
import { ease, RupeeFigure } from "@/components/ui";
import { quickAdd } from "@/lib/quick-add";

const phrase = "200 petrol";

/** Quick add, to try: it types "200 petrol" once, then the field is the visitor's. Nothing typed is kept or sent. */
export function TryQuickAdd() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.7 });
  const [text, setText] = useState("");
  const [mine, setMine] = useState(false);

  useEffect(() => {
    if (!seen || mine || text.length >= phrase.length) return;
    const id = setTimeout(() => setText(phrase.slice(0, text.length + 1)), text ? 95 : 500);
    return () => clearTimeout(id);
  }, [seen, mine, text]);

  const got = quickAdd(text);
  return (
    <div ref={box}>
      <label htmlFor="try" className="text-[16px] font-medium text-ink2">
        Try it: an amount and what it was for
      </label>
      <input
        id="try"
        value={text}
        onFocus={(e) => {
          if (!mine) {
            setMine(true);
            e.currentTarget.select();
          }
        }}
        onChange={(e) => {
          setMine(true);
          setText(e.target.value.slice(0, 32));
        }}
        placeholder="120 chai"
        autoComplete="off"
        enterKeyHint="done"
        className="font-display mt-2 w-full border-b-2 border-deep bg-transparent pb-2 text-[clamp(40px,5vw,76px)] leading-tight tracking-[-0.02em] !outline-none transition-shadow placeholder:text-ink2/40 focus:shadow-[0_2px_0_var(--color-deep)]"
      />
      <div className="flex min-h-[104px] items-center border-b border-rule" aria-live="polite">
        <AnimatePresence mode="wait">
          {got ? (
            <motion.div
              key="row"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="flex w-full items-center gap-4"
            >
              <span className="size-8 shrink-0" style={{ color: got.glyph ? categoryColor[got.glyph] : undefined }}>
                {got.glyph ? (
                  <CategoryIcon name={got.glyph} className="size-8" />
                ) : (
                  <span className="block size-3 rounded-full bg-ink2" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[19px] font-medium">{got.note || got.category}</span>
                <span className="block text-[16px] text-ink2">{got.category}, today</span>
              </span>
              <RupeeFigure value={got.amount} className="text-[38px]" />
            </motion.div>
          ) : (
            <motion.p
              key="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[17px] text-ink2"
            >
              {text ? "Add an amount, like 120" : "Your payment appears here"}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
