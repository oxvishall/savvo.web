/** Everything the site says about the app in one place, so copy never drifts. */
export const site = {
  name: "Savvo",
  fullName: "Savvo: UPI Expense Tracker",
  descriptor: "UPI expense tracker",
  tagline: "Get savvy with your money",
  description:
    "Savvo logs every UPI payment by itself from your bank SMS, sorts it into categories and tells you what it noticed. No typing, no servers: your money stays on your phone. Launching soon on Android.",
  repo: "https://github.com/oxvishall/savvo.app",
  releases: "https://github.com/oxvishall/savvo.app/releases",
  license: "MIT",
  /** Absolute origin for Open Graph URLs: SITE_URL, then Vercel's production URL, then localhost. */
  url:
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;
