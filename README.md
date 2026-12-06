# savvo.web

The promotion site for **[Savvo: UPI Expense Tracker](https://github.com/oxvishall/savvo.app)**, *Get savvy with your money*.
Savvo is launching soon on Android; this site explains what it does and points people to the repo to hear first.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, static) + TypeScript |
| Styling | Tailwind CSS 4, brand tokens in `src/app/globals.css` (same colours as the app) |
| Motion | framer-motion (component motion, reveals), GSAP + ScrollTrigger (pinned scroll scenes), Lenis (smooth scroll) |
| Font | Poppins, self-hosted from `src/fonts` (OFL) |

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Structure

```
src/
  app/                 layout (fonts, metadata), page (section order), icons and Open Graph image
  lib/site.ts          name, tagline, description and links: all site copy about the app starts here
  lib/gsap.ts          GSAP + ScrollTrigger registration
  components/
    brand/             Mark (the rising tick, with dip-and-rise) and Wordmark ("savvo | UPI expense tracker")
    phone/             CSS phone frame, the app's Home screen and the step screens
    sections/          Nav, Hero (+ live demo), HowItWorks, SmallPayments, WorksWith, Features,
                       Privacy, Roadmap, Faq, Cta, Footer
    SmoothScroll.tsx   Lenis on GSAP's ticker
    ui.tsx             Button, Reveal, Eyebrow, icons, rupee formatting
```

## Rules

- **Only claim what the app does.** Features come from `docs/ARCHITECTURE.md` (Status) in the app repo; anything
  not shipped goes in the Roadmap. The bank and payment-app lists in `WorksWith.tsx` mirror the app's tests and
  `payment_apps.dart`.
- **Made-up data only.** Every SMS, account number, reference and name in the mockups is invented.
- **Mobile first.** Check every change at 360–390px wide; pinned scroll scenes are desktop-only and stack on phones.
- **Android only, for now.** Mockups show an Android phone (`components/phone/Phone.tsx`), never an iPhone.
- **Both themes.** Use the colour roles (`surface`, `heading`, `accent`, `line`, `btn`) so dark mode works;
  mint panels get `on-mint`. Check every change in light and dark.
- **Keep it plain.** No eyebrow labels, decorative blobs, gradients, grain, emoji or slogan headings.
- **Respect reduced motion.** Smooth scroll, pinning and scrubbed effects switch off for `prefers-reduced-motion`.
- **No trackers, no forms.** Like the app, the site collects nothing.

## Deploy

Any static host works (Vercel is simplest). Set `SITE_URL` to the final domain so Open Graph links are absolute;
on Vercel the production URL is picked up automatically.
