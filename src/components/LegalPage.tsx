import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";

/** "22 December 2026" from "2026-12-22". */
export function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

/**
 * Layout for the policy and help pages (privacy, data safety, terms…): the site's nav and footer around a
 * readable column of text styled by `.legal` in globals.css.
 */
export function LegalPage({
  title,
  updated,
  lead,
  children,
}: {
  title: string;
  /** ISO date the page last changed, shown under the title. */
  updated?: string;
  /** One or two sentences: the page's point. */
  lead: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <Nav />
      <main className="bg-paper pt-32 pb-24 sm:pt-36">
        <article className="legal mx-auto max-w-3xl px-5">
          <h1 className="text-[36px] leading-[1.08] font-extrabold tracking-[-0.025em] text-heading sm:text-[48px]">
            {title}
          </h1>
          {updated && <p className="mt-3 text-[14px] text-ink2">Last updated {longDate(updated)}</p>}
          <div className="legal-lead mt-6">{lead}</div>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
