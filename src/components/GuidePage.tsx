import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/LegalPage";
import type { Guide } from "@/lib/guides";
import { site } from "@/lib/site";

/** Page metadata for a guide: title, description, canonical URL and article Open Graph tags. */
export function guideMetadata(g: Guide): Metadata {
  const path = `/guides/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: g.title,
      description: g.description,
      publishedTime: g.published,
      modifiedTime: g.updated,
    },
    twitter: { card: "summary_large_image", title: g.title, description: g.description },
  };
}

/** A guide: the reading layout, Article and breadcrumb structured data, and a short note about Savvo at the end. */
export function GuidePage({ guide, lead, children }: { guide: Guide; lead: ReactNode; children: ReactNode }) {
  const url = `${site.url}/guides/${guide.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.published,
        dateModified: guide.updated,
        mainEntityOfPage: url,
        image: `${site.url}/opengraph-image.png`,
        inLanguage: "en-IN",
        author: { "@type": "Person", name: site.developer, url: "https://github.com/oxvishall" },
        publisher: { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/icons/icon-512.png` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };
  return (
    <LegalPage title={guide.title} updated={guide.updated} lead={lead}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
      {children}
      <h2>About Savvo</h2>
      <p>
        {site.name} is a free, ad-free UPI expense tracker for Android. It logs payments from your bank SMS and
        payment-app alerts, sorts them into categories and keeps everything on your phone. It&apos;s{" "}
        <a href={site.repo}>open source</a> and{" "}
        {site.launched ? <a href={site.playUrl}>on Google Play</a> : "launching soon on the Play Store"}.{" "}
        <Link href="/">See how it works</Link>, or read the other <Link href="/guides">guides</Link>.
      </p>
    </LegalPage>
  );
}
