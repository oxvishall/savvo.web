/** Everything the site says about the app in one place, so copy never drifts. */
export const site = {
  name: "Savvo",
  fullName: "Savvo: UPI Expense Tracker",
  descriptor: "UPI expense tracker",
  tagline: "Get savvy with your money",
  /** Page title for search results (about 60 characters, leads with the phrases people search for). */
  seoTitle: "Savvo: Smart, Ad-Free UPI Expense Tracker for India",
  description:
    "Savvo is a smart, ad-free UPI expense tracker for Android. It logs every payment by itself from your bank SMS and sorts it into categories. No typing, no account, and your payments stay on your phone.",
  repo: "https://github.com/AfterhoursLabss/savvo.app",
  releases: "https://github.com/AfterhoursLabss/savvo.app/releases",
  /** The Play Store listing, public from launch day. */
  playUrl: "https://play.google.com/store/apps/details?id=com.oxvishall.savvo",
  /**
   * Launch switch. Set to true once the Play listing is public: every button becomes "Get it on Google Play", and
   * the FAQ, guides, structured data and llms.txt stop saying "launching soon".
   */
  launched: false as boolean,
  license: "MIT",
  /** Public contact for the privacy policy, support and Play listing. */
  contactEmail: "dev.vishalaakash@gmail.com",
  /** Who makes Savvo (the Play developer). */
  developer: "oxvishall",
  /** Effective date of the privacy policy and terms. */
  policyUpdated: "2026-12-26",
  /** Last meaningful content change; used by the sitemap. */
  updated: "2026-12-26",
  keywords: [
    "UPI expense tracker",
    "expense tracker",
    "smart expense tracker",
    "ad free expense tracker",
    "expense tracker without ads",
    "free expense tracker",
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
  /** Absolute origin for canonical, Open Graph and sitemap URLs: the live domain (SITE_URL overrides it). */
  url: process.env.SITE_URL ?? "https://savvo.oxvishall.xyz",
} as const;
