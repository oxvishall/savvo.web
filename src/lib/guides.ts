/** The how-to guides under /guides: one entry per page, used by the index, sitemap, footer and llms.txt. */
export type Guide = {
  slug: string;
  title: string;
  /** Search-result description, about 150 characters. */
  description: string;
  /** ISO date the guide was published. */
  published: string;
  /** ISO date of the last real content change. */
  updated: string;
};

export const guides: Guide[] = [
  {
    slug: "track-upi-expenses-automatically",
    title: "How to track UPI expenses automatically",
    description:
      "Four ways to keep track of your UPI spending in India, from bank statements to an expense tracker that logs payments from bank SMS by itself.",
    published: "2026-12-22",
    updated: "2026-12-22",
  },
  {
    slug: "ad-free-expense-tracker",
    title: "Why your expense tracker should be ad-free",
    description:
      "What ads in a money app can see, why it matters when the app reads your bank SMS, and five things to check before you install an expense tracker.",
    published: "2026-12-22",
    updated: "2026-12-22",
  },
  {
    slug: "find-missing-upi-payments",
    title: "Find the UPI payments your bank never texted you about",
    description:
      "Small UPI payments often come with no bank SMS. Here's why, how to spot the gap from your balance, and how to log them so your monthly total is right.",
    published: "2026-12-22",
    updated: "2026-12-22",
  },
];

/** Looks up a guide by its slug; throws if it doesn't exist (a typo in a page should fail the build). */
export function guide(slug: string): Guide {
  const g = guides.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
}
