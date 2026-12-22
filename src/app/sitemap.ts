import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

/** Policy and help pages, linked from the footer and the Play listing. */
const pages = ["privacy", "data-safety", "permissions", "delete-data", "terms", "support"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(site.updated),
      changeFrequency: "weekly",
      priority: 1,
      images: [`${site.url}/opengraph-image.png`],
    },
    ...pages.map((p) => ({
      url: `${site.url}/${p}`,
      lastModified: new Date(site.policyUpdated),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${site.url}/guides`,
      lastModified: new Date(guides.map((g) => g.updated).sort().at(-1)!),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...guides.map((g) => ({
      url: `${site.url}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
