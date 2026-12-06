import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Everyone may crawl everything, AI crawlers included: the more places that describe Savvo correctly, the better. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
