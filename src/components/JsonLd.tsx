import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";

/**
 * Structured data for search engines and AI assistants: the app, the website and the FAQ. Only facts that are
 * true today (no ratings, no store link until launch).
 */
export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: site.fullName,
        description: site.description,
        inLanguage: "en-IN",
      },
      {
        "@type": "MobileApplication",
        "@id": `${site.url}/#app`,
        name: site.fullName,
        alternateName: site.name,
        description: site.description,
        slogan: site.tagline,
        url: site.url,
        image: `${site.url}/icons/icon-512.png`,
        operatingSystem: "Android",
        applicationCategory: "FinanceApplication",
        applicationSubCategory: "Expense tracker",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        license: `${site.repo}/blob/main/LICENSE`,
        codeRepository: site.repo,
        sameAs: site.launched ? [site.repo, site.playUrl] : [site.repo],
        ...(site.launched && { installUrl: site.playUrl, downloadUrl: site.playUrl }),
        countriesSupported: "IN",
        featureList: [
          "Logs UPI payments automatically from bank SMS",
          "Reads payment app alerts for small payments banks don't text about",
          "Sorts payments into categories and learns from corrections",
          "Budgets and months that start on your salary day",
          "Insights by week, month and year",
          "Weekly, monthly and yearly recaps to share",
          "Export to Excel and PDF",
          "Works offline; data stays on the phone",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
