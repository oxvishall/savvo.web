import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, longDate } from "@/components/LegalPage";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides: tracking UPI expenses in India",
  description:
    "Short, practical guides to tracking UPI spending: automatic expense tracking, finding payments your bank didn't text about, and choosing an ad-free app.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <LegalPage
      title="Guides"
      lead={<p>Short, practical reads on keeping track of your UPI spending, whether or not you use Savvo.</p>}
    >
      {guides.map((g) => (
        <section key={g.slug}>
          <h2>
            <Link href={`/guides/${g.slug}`}>{g.title}</Link>
          </h2>
          <p>{g.description}</p>
          <p className="!mt-2 !text-[16px] text-ink2">{longDate(g.updated)}</p>
        </section>
      ))}
    </LegalPage>
  );
}
