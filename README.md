# EMRKraft — Marketing Website

Marketing site for **EMRKraft** (emrkraft.com), an AI-first EMR and practice management platform.
It is deliberately separate from the EMR application, which lives at `app.emrkraft.com`.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · shadcn-style components (cva + tailwind-merge) · Zod · PostgreSQL (`pg`) · Resend (email)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run typecheck`.

## Pages

| URL | Page |
| --- | --- |
| `/` | Homepage |
| `/platform` | Platform Overview |
| `/platform/electronic-medical-records` | Electronic Medical Records |
| `/platform/ai-clinical-assistant` | AI Clinical Assistant |
| `/platform/practice-management` | Practice Management |
| `/platform/smart-prescriptions` | Smart Prescriptions |
| `/platform/multi-clinic-management` | Multi-clinic Management |
| `/solutions` | Solutions by practice size |
| `/specialties` | Specialty Solutions |
| `/specialties/dermatology-emr` | Dermatology EMR |
| `/specialties/general-practice-emr` | General Practice EMR |
| `/security` | Security and Privacy |
| `/about`, `/contact`, `/request-demo`, `/login` | Company and conversion pages |
| `/insights`, `/insights/[slug]` | Blog / Insights |
| `/privacy`, `/terms` | Legal (starter text — needs legal review) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO |

## Project structure

```
src/
  app/                  routes, API routes, sitemap, robots, OG image, global CSS
  components/
    ui/                 Button, Card, SectionHeading, Eyebrow, IconTile, StatusBadge …
    layout/             Header, Footer, Logo, Analytics
    sections/           PageHero, FeaturePage template, CTA, FAQ, ProductTour …
    mockups/            HTML/CSS product mockups (kit.tsx + screens.tsx)
    forms/              Demo, contact and newsletter forms + shared hook and fields
    motion/             Scroll-reveal wrapper
  content/              All copy and data (capabilities, specialties, pages, posts)
  lib/                  site config, SEO helpers, Zod schemas, submission handler
```

## Editing content

- **What the site advertises:** `src/content/capabilities.ts`. Anything not live in the product
  must carry `planned: true`, which renders a visible **Planned** badge. Review these flags
  against the real product before launch.
- **Product / specialty pages:** `src/content/feature-pages.tsx` (one object per page, rendered by the `FeaturePage` template).
- **Articles:** `src/content/posts.ts`.
- **Navigation, contact email, URLs:** `src/lib/site.ts`.

Content rules followed throughout: no fabricated testimonials, logos or statistics; no
certification or compliance claims; all patient data in mockups is fictional.

## Design system

Tokens live in `src/app/globals.css` (`@theme`) and are available as Tailwind utilities.

| Token | Value | Utility |
| --- | --- | --- |
| Midnight Navy | `#101B2D` | `bg-navy`, `text-navy` |
| Royal Blue | `#3157D5` | `bg-royal`, `text-royal` |
| Electric Cyan | `#36C5F0` | `bg-cyan`, `text-cyan` |
| Off-white | `#F8FAFC` | `bg-canvas` |
| Charcoal | `#172033` | `text-ink` |
| Slate Grey | `#64748B` | `text-muted` |

Typography: **Manrope** for headings (`font-display`), **Inter** for body (`font-sans`), both self-hosted via Fontsource.
Shadows: `shadow-soft`, `shadow-lift`, `shadow-product`. Card radius: `rounded-card`.

## Forms

`/api/demo-request`, `/api/contact` and `/api/newsletter` share one handler (`src/lib/submissions.ts`):
Zod validation (same schema client and server), honeypot spam trap, per-IP rate limiting, then

1. **PostgreSQL** — if `DATABASE_URL` is set, rows are saved to `website_submissions` (table is created automatically).
2. **Email** — if `RESEND_API_KEY` is set, the team is notified at `LEADS_TO_EMAIL`.

Configure at least one in production. With neither, production returns an error asking the visitor
to email you (so leads are never silently dropped); in development submissions are logged to the console.

## Deploying to emrkraft.com (Vercel)

1. Import this repository at vercel.com → **Add New → Project** (framework is detected automatically).
2. Add the environment variables from `.env.example` (Production scope). For Postgres, Vercel Marketplace → Neon or Supabase gives you a `DATABASE_URL`.
3. Deploy, then open **Settings → Domains** and add `emrkraft.com` and `www.emrkraft.com` (redirect `www` → apex).
4. At your domain registrar, set the DNS records Vercel shows (typically an `A` record for the apex and a `CNAME` for `www`). SSL is issued automatically.
5. For email, verify `emrkraft.com` in Resend (adds SPF/DKIM DNS records) so `LEADS_FROM_EMAIL` can send.
6. After launch: submit `https://emrkraft.com/sitemap.xml` in Google Search Console, and set `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` if you want analytics.

Any Node 20+ host also works: `npm run build && npm start`.

## Before launch checklist

- [ ] Review every `planned` flag in `src/content/` against the actual product.
- [ ] Confirm the contact email in `src/lib/site.ts` (`hello@emrkraft.com`).
- [ ] Have `/privacy` and `/terms` reviewed by legal counsel.
- [ ] Set `DATABASE_URL` and/or `RESEND_API_KEY` and send a test demo request.
- [ ] Point `NEXT_PUBLIC_APP_URL` at the live application once `app.emrkraft.com` exists.
