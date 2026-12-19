# VidLash landing

A standalone Next.js landing page for VidLash, an AI tool that turns any topic into a short, character-led explainer video. This repository is separate from the `vidlash` studio app.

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

- `NEXT_PUBLIC_APP_URL`: URL of the VidLash app. Optional. Defaults to `http://localhost:3001` in dev and `https://app.vidlash.si` in production (`lib/app-url.ts`). Sign-up buttons open `<app>/signup` (with `?topic=` when a topic was typed); “Sign in” opens `<app>/login`.
- `NEXT_PUBLIC_SITE_URL`: canonical landing-page origin, including `https://`. Optional: production defaults to `https://vidlash.si`, previews use their Vercel hostname.

Do not put secret API keys into `NEXT_PUBLIC_` variables.

## Included

- Responsive floating navigation, original cinematic hero, a curved, automatically scrolling photo carousel.
- Product benefits, interactive short/long format switcher, responsive pricing, final CTA and footer.
- Drag and keyboard carousel navigation, pause on hover/focus, and reduced-motion support.
- Local artwork and fonts, branded favicon, social metadata, reduced-motion support.

This is the marketing site. The example Shorts come from the team's own YouTube channels (Cloudinary, `lib/showcase.ts`) and are labelled as examples, not VidLash output. This repository contains no AI calls, account flows, payments, or server-side data storage; sign-up and sign-in happen in the app.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

See [design notes](docs/design-notes.md) for sources and branding.

## Pricing component

The supplied three-plan pricing component is integrated at `components/ui/pricing-section.tsx`, with shared Card and TimelineContent helpers in `components/ui/`. It uses the existing global CSS and VidLash palette instead of introducing Tailwind preflight or replacing the site's styling. TypeScript is already configured. Motion, Lucide, and NumberFlow are installed through npm.

Starter is $99/month for 990 credits, Business is $499/month for 4,990 credits, and Enterprise is $999/month for 9,990 credits, matching the app. At $0.10 per credit, starting an idea or a new version uses 30 credits, each MP4 export uses 20, and each transcript or caption file uses 1. The cards show 19, 99 and 199 complete videos respectively, assuming one start and one MP4 per video. Unused credits carry over; clean exports require an active paid month. New accounts receive 30 welcome credits for one watermarked preview.

Only monthly plans are advertised. The pricing section remains a product preview with no checkout, payment collection or automatic renewal. All plan buttons open the app's sign-up page to explore the studio. Existing paid-period IDs and balances are managed in the app; this frontend cannot grant credits or activate a subscription.
