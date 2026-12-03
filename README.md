# VidLash landing

A standalone Next.js landing page for VidLash, a short-form and long-form AI story video generator. This repository is separate from the `vidlash` studio app.

## Run locally

Node.js 22 is required.

```sh
npm ci
npm run dev
```

Open [http://localhost:3002](http://localhost:3002).

## Deploy to Vercel

Import this GitHub repository into Vercel and use its detected **Next.js** preset. Keep the default build command (`npm run build`) and output directory. No database or API keys are needed for this frontend.

Optional environment variables:

- `NEXT_PUBLIC_STUDIO_URL`: deployed URL of the VidLash app. All primary calls to action point there when configured. Otherwise they point to the landing page’s closing section.
- `NEXT_PUBLIC_SITE_URL`: canonical deployed landing-page origin, including `https://`. If absent, social metadata uses Vercel's production or preview hostname automatically.

Do not put secret API keys into `NEXT_PUBLIC_` variables.

## Included

- Responsive floating navigation, original cinematic hero, swipeable story concept cards.
- Product features, workflow, interactive short/long format switcher, FAQ, final CTA and footer.
- Keyboard-accessible concept dialogs with focus trapping and Escape dismissal.
- Local artwork and fonts, branded favicon, social metadata, reduced-motion support.

This is a frontend product preview. The sample cards are illustrative concepts, not rendered AI videos. This repository contains no app screens, AI calls, account flows, lead collection, payments, or server-side data storage. The existing studio can be connected with `NEXT_PUBLIC_STUDIO_URL` later.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

See [design notes](docs/design-notes.md) for sources and branding.
