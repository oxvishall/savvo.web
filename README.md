# savvo.web

The promotion site for **[Savvo: UPI Expense Tracker](https://github.com/AfterhoursLabss/savvo.app)**, *Get savvy with your money*.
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
  app/                 layout (fonts, metadata), page, robots, sitemap, manifest, llms.txt routes, icons, share images
  lib/                 site.ts (name, tagline, links), faqs.ts, llms.ts, theme.ts, intro.ts, gsap.ts
  components/
    brand/             Mark (the rising tick) and Wordmark ("savvo | UPI expense tracker")
    phone/             Android phone frame, the app's Home screen and the step screens
    sections/          Nav, Hero (+ live demo), HowItWorks, SmallPayments, WorksWith, Features,
                       Privacy, Roadmap, Faq, Cta, Footer
    IntroLoader.tsx    launch screen, once per visit
    ThemeToggle.tsx    light / dark
    JsonLd.tsx         structured data (app, website, FAQ)
    SmoothScroll.tsx   Lenis on GSAP's ticker
    ui.tsx             Button, Reveal, icons, rupee formatting
banners/               source and render script for the share image and X / LinkedIn banners
public/                icons and banners
```
