"use client";

import { usePathname } from "next/navigation";
import { Mark } from "@/components/brand/Mark";
import { Wordmark } from "@/components/brand/Wordmark";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Savvo",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Features", href: "#features" },
      { label: "Privacy", href: "#privacy" },
      { label: "FAQ", href: "#faq" },
      { label: "Guides", href: "/guides" },
    ],
  },
  {
    title: "Open source",
    links: [
      { label: "GitHub", href: site.repo },
      { label: "Releases", href: site.releases },
      { label: "Report an issue", href: `${site.repo}/issues` },
      { label: `${site.license} license`, href: `${site.repo}/blob/main/LICENSE` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Data safety", href: "/data-safety" },
      { label: "Permissions", href: "/permissions" },
      { label: "Delete your data", href: "/delete-data" },
      { label: "Terms of use", href: "/terms" },
      { label: "Support", href: "/support" },
    ],
  },
];

export function Footer() {
  // Section links ("#how") point back to the home page from other pages.
  const base = usePathname() === "/" ? "" : "/";
  return (
    <footer className="relative overflow-hidden bg-forest text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 px-5 pt-20 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3">
            <Mark size={40} variant="dark" />
            <Wordmark size={30} tone="light" />
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">
            {site.tagline}. A UPI expense tracker that fills itself in from your bank SMS, and keeps your payments on
            your phone.
          </p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-[13px] font-bold tracking-[0.16em] text-mint uppercase">{c.title}</p>
            <ul className="mt-4 space-y-1">
              {c.links.map((l) => {
                const external = l.href.startsWith("http");
                const href = l.href.startsWith("#") ? base + l.href : l.href;
                return (
                  <li key={l.label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-10 items-center text-[15px] text-white/75 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 py-6 text-[13px] text-white/50 sm:flex-row sm:justify-between">
        <p>© 2026 Savvo · Made in India · Formerly Nazar</p>
        <p>Not affiliated with any bank or payment app.</p>
      </div>

    </footer>
  );
}
