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
  /** Public contact for the privacy policy, support and Play listing. */
  contactEmail: "dev.vishalaakash@gmail.com",
  /** Who makes Savvo (the Play developer). */
  developer: "oxvishall",
  /** Effective date of the privacy policy and terms. */
  policyUpdated: "2026-12-22",
  /** Last meaningful content change; used by the sitemap. */
  updated: "2026-12-06",
  keywords: [
    "UPI expense tracker",
    "expense tracker app",
    "automatic expense tracker",
    "SMS expense tracker",
    "budget app India",
    "money manager India",
    "UPI spending tracker",
    "Google Pay expense tracker",
    "PhonePe expense tracker",
    "personal finance app",
    "privacy-first finance app",
    "open source expense tracker",
    "Android expense tracker",
  ],
  /** Absolute origin for Open Graph URLs: SITE_URL, then Vercel's production URL, then localhost. */
  url:
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;
