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

- `NEXT_PUBLIC_APP_URL`: URL of the VidLash app. Optional. Defaults to `http://localhost:3001` in dev and the placeholder `https://app.vidlash.example` in production (`lib/app-url.ts`). Sign-up buttons open `<app>/signup` (with `?topic=` when a topic was typed); “Sign in” opens `<app>/login`.
- `NEXT_PUBLIC_SITE_URL`: canonical deployed landing-page origin, including `https://`. If absent, social metadata uses Vercel's production or preview hostname automatically.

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

Monthly prices are $99, $499, and $999. Annual billing is calculated in cents as 12 months less 20%: $950.40, $4,790.40, and $9,590.40. These are total annual charges, labeled `/year`. The pricing section remains a product preview with no checkout or payment backend. All plan buttons open the app's sign-up page.
