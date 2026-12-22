import { site } from "@/lib/site";

/** FAQ shown on the page and in its FAQPage structured data. */
export const faqs: { q: string; a: string }[] = [
  {
    q: "When can I download Savvo?",
    a: "Soon, on the Play Store for Android. It's being tested with friends first. Watch the GitHub repo's releases to hear the moment it's out.",
  },
  {
    q: "Is it free?",
    a: `Yes. Savvo is free and open source under the ${site.license} license. No account, no sign-up.`,
  },
  {
    q: "Does Savvo have ads?",
    a: "No. Savvo is an ad-free expense tracker: no banner ads, no pop-ups and no advertising ID. Your spending is never used to sell you anything.",
  },
  {
    q: "What makes Savvo a smart expense tracker?",
    a: "You don't type payments in. Savvo reads your bank SMS and payment-app alerts, logs each UPI, card and bank payment, picks a category, merges the same payment reported twice and learns from your corrections. It also spots small payments your bank didn't text about.",
  },
  {
    q: "Does my data leave my phone?",
    a: "Your payments and messages don't. They're stored only on your phone, phone backups are turned off for Savvo, and they're never uploaded; they only leave when you export a report yourself. The app sends anonymous usage stats (which screens are used, never amounts or messages), and you can turn that off in Settings.",
  },
  {
    q: "Why does it need SMS permission?",
    a: "To log payments from your bank's messages without you typing. Savvo reads only business senders (like VM-HDFCBK), never messages from people. You can turn it off any time and still add payments by hand.",
  },
  {
    q: "Which banks does it support?",
    a: "Formats from HDFC Bank, SBI, ICICI Bank, Axis Bank, SBI Card and Paytm are tested, and a generic reader handles many other banks' UPI messages. If yours is missed, open an issue on GitHub with the message, with account numbers and names removed.",
  },
  {
    q: "Does it work on iPhone?",
    a: "Not yet. iPhones don't let apps read SMS, so the iPhone version will use a one-minute Shortcuts setup that forwards bank messages to Savvo. It's on the roadmap.",
  },
  {
    q: "Will moving money between my own accounts count as spending?",
    a: "No. Self transfers, and the credit they cause on your other account, are recognised and left out of your totals.",
  },
  {
    q: "Wasn't this called Nazar?",
    a: "Yes. Same app, new name: Savvo, from “savvy”. Formerly Nazar.",
  },
];
