# Operation Oasis

Marketing site for **Operation Oasis**, a structured sober living community in Ellicott City, Maryland, built as a housing companion to [Glass House Recovery](https://glasshouserecovery.com).

This repo covers the **front end only** — design, layout, copy, responsiveness, and polish. There is no database, auth, or server-side backend here by design; it's meant to be portable and easy to plug into whatever hosting/backend setup comes next (Cloud Run, etc).

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, TypeScript, React 19)
- [Tailwind CSS](https://tailwindcss.com) v4 for styling / design tokens
- [lucide-react](https://lucide.dev) for icons
- No database, no auth, no server actions that call external services — fully static-friendly

## Getting started

Requires Node 20+.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other useful scripts:

```bash
npm run build   # production build (also a good way to catch type/lint errors)
npm run start   # serve the production build locally
npm run lint    # eslint
```

## Project structure

```
src/
  app/                  Route segments (App Router). One folder per page.
    page.tsx            Homepage
    about/               /about
    housing/             /housing — "The Houses"
    program/             /program — phase system & daily structure
    admissions/          /admissions — apply + contact form
    faq/                 /faq
    layout.tsx           Root layout: fonts, <Header>, <Footer>
    globals.css          Design tokens (colors, fonts) via Tailwind v4 @theme
  components/
    layout/              Header (incl. mobile nav) and Footer
    sections/            Reusable page sections (CTASection, PageHero)
    forms/                ContactForm (see "Forms" below)
    ui/                   Design-system primitives (Button, Container, etc.)
  lib/
    site-config.ts       Contact info, nav links, address, form endpoint — edit here first
public/
  images/                Generated placeholder photography (see "Images" below)
```

## Content & branding

- All copy is real draft copy, not lorem ipsum — treat it as a strong first draft to react to, not final legal/clinical language.
- Site-wide details (phone, email, address, nav links, hours) live in one place: `src/lib/site-config.ts`. Update the placeholder contact info there.
- **Logo:** the real logo file wasn't available to place in this repo, so `src/components/ui/Logo.tsx` renders a small code-based wordmark/mark instead. To swap in the real logo:
  1. Drop the file(s) into `public/logo/`.
  2. Replace the contents of `Logo.tsx` with a `next/image` reference to it (keep the `light` vs default variants for use on dark backgrounds like the footer).
  3. Consider regenerating `src/app/icon.svg` (the browser tab favicon) from the real mark too.

## Images & video

`public/images/` contains a mix of AI-generated placeholder photography and supplied stock photos (desert/oasis exteriors, house interiors, sand textures) that visually match the intended aesthetic — warm, editorial, non-clinical. Notable files:

- `hero-oasis-poster.jpg` — poster frame / `prefers-reduced-motion` fallback for the homepage hero video
- `footsteps.jpg` — vertical crop used in the homepage "Treatment ends on a Friday" section
- `sand-ripples.jpg` — vertical texture image used at the top of the About page
- `house-exterior.jpg`, `living-room.jpg`, `bedroom.jpg`, `kitchen.jpg` — house/interior shots used on the homepage and Housing page
- `journey-path.jpg` — used as the CTA section background near the bottom of every page
- `hero-oasis.jpg`, `community-porch.jpg` — original placeholders, currently unused but left in place in case they're useful elsewhere

`public/videos/hero-oasis.{mp4,webm}` is the homepage hero background: a 12-second, muted, looping clip of windblown desert sand, trimmed and compressed from the source footage. It renders with a warm sepia/clay color treatment (`filter: sepia(...) saturate(...) contrast(...) brightness(...)` plus a `clay-700` multiply tint) applied live in CSS in `src/app/page.tsx`, so the tone can be tweaked without re-exporting the video. Visitors with `prefers-reduced-motion` enabled see the static poster image instead of the autoplaying video.

Swap any of these for real photography/video by keeping the same filenames (or updating the `src` paths in the relevant page files).

## Forms

The admissions contact form (`src/components/forms/ContactForm.tsx`) is intentionally **frontend-only for now**:

- If `NEXT_PUBLIC_FORM_ENDPOINT` is unset, submitting the form simulates a network request, logs the payload to the browser console, and shows the success state. Nothing is sent anywhere.
- If `NEXT_PUBLIC_FORM_ENDPOINT` is set (see `.env.local.example`), the form will `POST` a JSON payload (`name`, `relationship`, `email`, `phone`, `referral`, `message`) to that URL instead.

Copy `.env.local.example` to `.env.local` and fill in the endpoint whenever the backend is ready — no code changes needed.

## Responsiveness

Every page is designed and tested across three breakpoints: mobile (~390px), tablet (~834px), and desktop (1280px+). The header collapses into a slide-down mobile menu below the `lg` breakpoint (1024px).

## Deployment notes

Nothing here is tied to a specific host. It builds to a standard Next.js output (`npm run build`) and will run anywhere Node/Next is supported, including Cloud Run via a standard Next.js Dockerfile — no code changes anticipated on this end for that move.
