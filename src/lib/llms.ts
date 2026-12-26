import { faqs } from "@/lib/faqs";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

// Plain-Markdown descriptions for AI assistants (https://llmstxt.org). Facts only: what ships today, what's planned.

const summary = `Savvo is a free, ad-free, open-source smart UPI expense tracker for Android, ${site.launched ? "available" : "launching soon"} on the Play Store. It reads the user's bank SMS, logs every UPI payment by itself, sorts it into categories and points out spending patterns. There is no account and payments are stored only on the phone.`;

const features = `## What it does today

- Logs UPI payments automatically from bank SMS (business senders only, never messages from people).
- Tested SMS formats: HDFC Bank, SBI, ICICI Bank, Axis Bank, SBI Card and Paytm, plus a generic reader for other banks.
- Reads payment-app alerts for small payments banks don't text about (Google Pay, PhonePe, Paytm, BHIM, Amazon Pay, CRED, MobiKwik, Freecharge, super.money, Navi and the HDFC, SBI, ICICI, Axis and Kotak bank apps). Alerts that aren't payments are dropped.
- Asks "Did you pay with Google Pay?" when a payment app was open and nothing was logged (optional Usage access; times only, never the screen).
- Shows a "Missing amount" card when the bank balance drops more than the logged payments explain. Never adds a payment on its own.
- Logs payments while the app is closed too, with one quiet notification a few minutes later (optional).
- Merges the same payment arriving as an SMS and an app alert, so nothing is counted twice; self transfers are left out of totals.
- 19 built-in categories plus custom ones; correcting a payee once teaches Savvo for good.
- Quick add in plain words ("200 petrol" becomes ₹200 in Fuel, today).
- A home-screen widget, added from Settings: the month's skyline and total, an eye icon that hides the amount, and one-tap Food, Auto, Groceries and Other buttons that open Quick add. A small version shows today and the last seven days.
- Months can start on the user's salary day; budgets, Insights and exports follow it.
- Money in and money out, Insights by week/month/year, export to Excel or PDF.
- Home shows the month as a skyline: each day a building as tall as what was spent, each window a payment.
- "Savvo noticed" cards, illustrated from the user's own figures.
- Weekly, monthly and yearly recaps with a new design each time, to share as pictures; amounts are hidden unless turned on.
- Optional evening reminder for small payments, light and dark mode, a short guided tour, XP that unlocks features.`;

const privacy = `## Privacy

- No account, no sign-up. Payments live in an on-device database and are never uploaded.
- Android and iCloud backups are switched off for Savvo, so history is never copied off the phone silently.
- SMS, payees and amounts never leave the phone unless the user exports a report or shares a card (amounts are hidden on cards unless turned on). The app sends anonymous usage stats (Firebase Analytics: screens and feature use only), which users can turn off in Settings. No ads, no advertising ID.
- Open source under the ${site.license} license: ${site.repo}`;

const roadmap = `## Planned (not shipped yet)

${site.launched ? "" : "- Play Store launch after a two-week test with friends.\n"}- Quick add by voice, including Hinglish ("doodh wale ko 600 diye").
- Ask questions about spending, answered from totals and categories only.
- iPhone support through a Shortcuts automation (iPhones don't let apps read SMS).
- Opt-in encrypted backup.`;

export function llmsTxt() {
  return `# ${site.fullName}

> ${summary}

Tagline: ${site.tagline}.

## Links

- [Website](${site.url}/): what Savvo does, how it works, privacy and FAQ
- [How it works](${site.url}/#how): from bank SMS to a sorted payment
- [Features](${site.url}/#features)
- [Privacy](${site.url}/#privacy)
- [FAQ](${site.url}/#faq)
- [Source code](${site.repo}): Flutter app, MIT licensed
- [Releases](${site.releases}): watch for the launch
- [Privacy policy](${site.url}/privacy): what the app reads and that it all stays on the phone
- [Data safety](${site.url}/data-safety): only anonymous usage stats collected; nothing shared
- [Permissions](${site.url}/permissions): SMS, Notification access, Usage access and notifications, and why
- [Delete your data](${site.url}/delete-data)
- [Terms of use](${site.url}/terms)
- [Support](${site.url}/support): ${site.contactEmail}
- [Full text for LLMs](${site.url}/llms-full.txt)

## Guides

${guides.map((g) => `- [${g.title}](${site.url}/guides/${g.slug}): ${g.description}`).join("\n")}

## Key facts

- Platform: Android (iPhone planned). Price: free. Country: India (UPI).
- Status: ${site.launched ? `available on the Play Store: ${site.playUrl}` : "launching soon on the Play Store; not available to download yet"}.
- Data: payments stay on the phone; no account; optional anonymous usage stats.
`;
}

export function llmsFullTxt() {
  const faq = faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");
  return `# ${site.fullName}

> ${summary}

Tagline: ${site.tagline}. Website: ${site.url}/. Source: ${site.repo}

## How it works

1. You pay with any UPI app, card or bank app. Your bank texts you.
2. Savvo reads the SMS: amount, who you paid, the account (masked) and whether money went out or came in.
3. The payment is sorted into a category; tap to confirm, or correct it once and Savvo learns that payee.
4. Savvo tells you what it noticed: spending creeping up, budgets on track, small habits that add up.

${features}

${privacy}

${roadmap}

## FAQ

${faq}
`;
}
