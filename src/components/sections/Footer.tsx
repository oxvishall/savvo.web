"use client";

import { usePathname } from "next/navigation";
import { Mark } from "@/components/brand/Mark";
import { Wordmark } from "@/components/brand/Wordmark";
import { site } from "@/lib/site";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Savvo",
    links: [
      ["How it works", "#how"],
      ["Features", "#features"],
      ["Privacy", "#privacy"],
      ["Questions", "#faq"],
      ["Guides", "/guides"],
    ],
  },
  {
    title: "Open source",
    links: [
      ["GitHub", site.repo],
      ["Releases", site.releases],
      ["Report an issue", `${site.repo}/issues`],
      [`${site.license} license`, `${site.repo}/blob/main/LICENSE`],
    ],
  },
  {
    title: "Policies",
    links: [
      ["Privacy policy", "/privacy"],
      ["Data safety", "/data-safety"],
      ["Permissions", "/permissions"],
      ["Delete your data", "/delete-data"],
      ["Terms of use", "/terms"],
      ["Support", "/support"],
    ],
  },
];

/** The street the last city stands on. */
export function Footer() {
  // Section links ("#how") point back to the home page from other pages.
  const base = usePathname() === "/" ? "" : "/";
  return (
    <footer className="bg-street text-onstreet">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-12 pt-16 pb-14 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:pt-24">
        <div className="col-span-2 lg:col-span-1">
          <span className="flex items-center gap-3">
            <Mark size={44} variant="dark" />
            <Wordmark size={35} />
          </span>
          <p className="mt-5 max-w-[24em] text-[17px] leading-[1.5] text-onstreet2">
            Fills itself in from your bank SMS, and keeps your payments on your phone.
          </p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-[16px] font-semibold">{c.title}</p>
            <ul className="mt-2">
              {c.links.map(([label, to]) => {
                const external = to.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={to.startsWith("#") ? base + to : to}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-11 items-center text-[16px] text-onstreet2 decoration-1 underline-offset-[5px] hover:text-onstreet hover:underline"
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap">
        <div className="flex flex-col gap-1 border-t border-onstreet/15 py-6 text-[15px] text-onstreet2 sm:flex-row sm:justify-between">
          <p>© 2026 Savvo, made in India</p>
          <p>Not affiliated with any bank or payment app.</p>
        </div>
      </div>
    </footer>
  );
}
