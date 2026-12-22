import type { MetadataRoute } from "next";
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
  ];
}
