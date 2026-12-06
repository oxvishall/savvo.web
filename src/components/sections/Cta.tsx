"use client";

import { Mark } from "@/components/brand/Mark";
import { AndroidIcon, Button, GitHubIcon } from "@/components/ui";
import { site } from "@/lib/site";

/** Closing call to action: launching soon, watch the repo to hear first. */
export function Cta() {
  return (
    <section className="bg-paper px-3 pb-24 sm:px-5 sm:pb-32">
      <div className="relative mx-auto max-w-6xl overflow-hidden on-mint rounded-[32px] bg-mint px-6 py-20 text-center sm:px-12 sm:py-24">
        <div className="relative flex flex-col items-center">
          <div className="grid size-24 place-items-center rounded-[26px] bg-surface">
            <Mark size={86} animate />
          </div>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-btn px-4 py-1.5 text-[13px] font-semibold text-btn-fg">
            <AndroidIcon className="size-3.5" /> Google Play · coming soon
          </p>
          <h2 className="mt-5 max-w-3xl text-[40px] leading-[1.02] font-extrabold tracking-[-0.03em] text-heading sm:text-[64px]">
            Be the first to get savvy.
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-heading/75 sm:text-[19px]">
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
          <p className="mt-6 text-[13px] text-heading/60">
            On GitHub: Watch → Custom → Releases. Free, open source, no account.
          </p>
        </div>
      </div>
    </section>
  );
}
