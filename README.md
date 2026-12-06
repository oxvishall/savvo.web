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
