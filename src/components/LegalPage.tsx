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
      <main className="bg-page pt-32 pb-28 lg:pt-44 lg:pb-40">
        <article className="legal mx-auto max-w-[760px] px-5">
          <h1 className="display text-[clamp(42px,5vw,68px)]">{title}</h1>
          {updated && <p className="!mt-4 !text-[16px] text-ink2">Last updated {longDate(updated)}</p>}
          <div className="legal-lead mt-7">{lead}</div>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
