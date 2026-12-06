"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Mark } from "@/components/brand/Mark";
import { AndroidIcon, Button, GitHubIcon } from "@/components/ui";
import { site } from "@/lib/site";

/** Closing call to action: launching soon, watch the repo to hear first. */
export function Cta() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <section className="bg-paper px-3 pb-24 sm:px-5 sm:pb-32">
      <motion.div
        ref={ref}
        style={{ scale }}
        className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-[radial-gradient(900px_600px_at_50%_0%,#d6f3e6_0%,#a8e6cf_55%,#8fd9bd_100%)] px-6 py-20 text-center sm:px-12 sm:py-28"
      >
        <motion.div style={{ rotate }} className="absolute -top-16 -left-16 opacity-30" aria-hidden>
          <Mark size={220} variant="onMint" />
        </motion.div>
        <motion.div style={{ rotate }} className="absolute -right-20 -bottom-20 opacity-25" aria-hidden>
          <Mark size={260} variant="onMint" />
        </motion.div>

        <div className="relative flex flex-col items-center">
          <div className="grid size-28 place-items-center rounded-[30px] bg-white shadow-[0_30px_60px_-20px_rgba(15,61,46,.4)] sm:size-32">
            <Mark size={86} animate />
          </div>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-1.5 text-[13px] font-semibold text-white">
            <AndroidIcon className="size-3.5" /> Google Play · coming soon
          </p>
          <h2 className="mt-5 max-w-3xl text-[40px] leading-[1.02] font-extrabold tracking-[-0.03em] text-forest sm:text-[64px]">
            Be the first to get savvy.
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-forest/75 sm:text-[19px]">
            Savvo is launching soon on Android. Watch the repo on GitHub and you&apos;ll know the day it lands.
          </p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button href={site.releases} external>
              <AndroidIcon className="size-4" /> Get notified at launch
            </Button>
            <Button href={site.repo} external variant="glass">
              <GitHubIcon className="size-4" /> Star on GitHub
            </Button>
          </div>
          <p className="mt-6 text-[13px] text-forest/60">
            On GitHub: Watch → Custom → Releases. Free, open source, no account.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
