"use client";

import { useRef } from "react";
import { Mark } from "@/components/brand/Mark";
import { Button, Eyebrow, GitHubIcon, Reveal } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";

const statement =
  "Your money stays on your phone. No account, no sign-up, no servers. Savvo reads only messages from banks, never your personal chats, and nothing leaves your phone unless you export it.";

const promises = [
  {
    title: "No account, no servers",
    body: "There's nothing to sign up for and nowhere for your payments to be uploaded. They live in a database on your phone.",
    icon: "M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3zm-1 14-4-4 1.4-1.4 2.6 2.6 5.6-5.6L18 9l-7 7z",
  },
  {
    title: "Only bank messages",
    body: "Savvo reads business senders only (bank IDs like VM-HDFCBK), never messages from people. Payment alerts come from a fixed list of payment apps.",
    icon: "M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm3 5v2h10V9H7zm0 4v2h7v-2H7z",
  },
  {
    title: "No silent cloud copies",
    body: "Android and iCloud backups are switched off for Savvo, so your history is never copied off the phone behind your back.",
    icon: "M19 18H6a4 4 0 0 1-.5-8A6 6 0 0 1 17 8.5 4.5 4.5 0 0 1 19 18zM3.3 2.3 2 3.6l18.4 18.4 1.3-1.3L3.3 2.3z",
  },
  {
    title: "You decide, always",
    body: "Savvo never adds a guessed payment. Missing amounts and \"Did you pay?\" checks wait for your tap. Every permission can be turned off.",
    icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 15-5-5 1.4-1.4 3.6 3.6 7.6-7.6L20 8l-9 9z",
  },
];

export function Privacy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          words,
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="privacy" className="grain relative overflow-hidden bg-forest py-24 text-white sm:py-36">
      <div className="absolute -top-40 right-[-10%] size-[640px] rounded-full bg-deep/40 blur-3xl" aria-hidden />
      <div className="absolute bottom-[-20%] left-[-10%] size-[520px] rounded-full bg-mint/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="flex items-center gap-3">
          <Mark size={34} variant="dark" animate />
          <Eyebrow tone="mint">Privacy first, by design</Eyebrow>
        </Reveal>

        <p
          data-statement
          className="mt-8 max-w-5xl text-[30px] leading-[1.18] font-bold tracking-[-0.02em] sm:text-[44px] lg:text-[56px]"
        >
          {statement.split(" ").map((w, i) => (
            <span key={i} data-word className="inline-block">
              {w}&nbsp;
            </span>
          ))}
        </p>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-24">
          {promises.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.06}
              className="rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur-sm sm:p-7"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-mint/15 text-mint">
                <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
                  <path d={p.icon} />
                </svg>
              </span>
              <h3 className="mt-5 text-[21px] font-bold tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-white/70">{p.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-mint p-6 text-forest sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-[24px] font-extrabold tracking-[-0.015em]">Don&apos;t trust us. Read the code.</h3>
            <p className="mt-1.5 max-w-xl text-[15.5px] text-forest/75">
              Savvo is free and open source under the {site.license} license. Every rule for reading SMS is in the
              repo, with tests.
            </p>
          </div>
          <Button href={site.repo} external className="shrink-0">
            <GitHubIcon className="size-4" /> View on GitHub
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
