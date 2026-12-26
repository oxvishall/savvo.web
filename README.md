# savvo.web

The promotion site for **[Savvo: UPI Expense Tracker](https://github.com/AfterhoursLabss/savvo.app)**, *Get savvy with your money*.
Savvo is launching soon on Android; this site explains what it does and points people to the repo to hear first.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, static) + TypeScript |
| Styling | Tailwind CSS 4, tokens and scene colours in `src/app/globals.css` (the same as the app) |
| Motion | framer-motion (component motion, reveals), GSAP + ScrollTrigger (pinned scroll scenes), Lenis (smooth scroll) |
| Fonts | Tenor Sans for headings and big numbers, Figtree for the rest, self-hosted from `src/fonts` (OFL) |

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## The look

The page is the app's city: the hero is a made-up December drawn as a skyline, one building per day and one window per
payment (`src/lib/city.ts`), and each part of the page is either a ruled page or one flat colour with a street under it.
No boxes, gradients or pills. Tenor Sans has no ₹, so set big amounts with `RupeeFigure`. Every figure on the page comes
from the same month; keep them agreeing.

## When Savvo is on the Play Store

Set `launched: true` in `src/lib/site.ts`. The buttons, FAQ, roadmap, `llms.txt` and structured data all follow it.

## Structure

```
src/
  app/                 layout (fonts, metadata), page, robots, sitemap, manifest, llms.txt routes, icons, share images
  lib/                 site.ts (name, tagline, links), city.ts, quick-add.ts, faqs.ts, llms.ts, theme.ts, intro.ts, gsap.ts
  components/
    brand/             Mark (the rising tick) and Wordmark ("savvo | UPI expense tracker")
    art/               the city and everything standing in it (shops, tank, auto, chai stall…)
    phone/             Android phone frame and the app's Home screen
    sections/          Nav, Hero (+ live demo), HowItWorks, SmallPayments, WorksWith, Features (+ quick add to try),
                       Recaps, Privacy, Roadmap, Faq, Cta, Footer
    IntroLoader.tsx    the app's sunrise loading screen, once per visit
    ThemeToggle.tsx    light / dark
    JsonLd.tsx         structured data (app, website, FAQ)
    SmoothScroll.tsx   Lenis on GSAP's ticker
    ui.tsx             Action, TextLink, Reveal, RupeeFigure
banners/               source and render script for the share image and X / LinkedIn banners
public/                icons and banners
```
