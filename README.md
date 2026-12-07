# EMRKraft — Marketing Website

Marketing site for **EMRKraft** (emrkraft.com), an AI-first EMR and practice management platform.
It is deliberately separate from the EMR application, which lives at `app.emrkraft.com`.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · shadcn-style components (cva + tailwind-merge) · Zod · Web3Forms (form delivery) · static export for GitHub Pages

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Other scripts: `npm run build` (writes the static site to `out/`), `npm run typecheck`.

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
| `/sitemap.xml`, `/robots.txt`, `/og.png` | SEO |

## Project structure

```
src/
  app/                  routes, sitemap, robots, global CSS
  components/
    ui/                 Button, Card, SectionHeading, Eyebrow, IconTile, StatusBadge …
    layout/             Header, Footer, Logo, Analytics
    sections/           PageHero, FeaturePage template, CTA, FAQ, ProductTour …
    mockups/            HTML/CSS product mockups (kit.tsx + screens.tsx)
    forms/              Demo, contact and newsletter forms + shared hook and fields
    motion/             Scroll-reveal wrapper
  content/              All copy and data (capabilities, specialties, pages, posts)
  lib/                  site config, SEO helpers, Zod schemas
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

The site is exported as static files, so there is no server. The demo, contact and newsletter
forms validate in the browser (Zod), include a honeypot spam trap, and are delivered by
[Web3Forms](https://web3forms.com), which emails each submission to your inbox.

Get a free access key at web3forms.com (enter the inbox that should receive leads) and set it as
`NEXT_PUBLIC_WEB3FORMS_KEY`. The key is public by design. Without a key, forms show an error
asking the visitor to email you, so leads are never silently dropped.

## Deploying to emrkraft.com (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.

1. Make sure the code is on the `main` branch.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   (On a free GitHub account, Pages requires the repository to be public.)
3. Repo **Settings → Secrets and variables → Actions → Variables → New repository variable**:
   `NEXT_PUBLIC_WEB3FORMS_KEY` = your Web3Forms key. Optional: `NEXT_PUBLIC_GA_ID`,
   `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `NEXT_PUBLIC_APP_URL`.
4. Push to `main` (or run the workflow from the **Actions** tab) and wait for it to go green.
5. **Settings → Pages → Custom domain:** `emrkraft.com`. At your registrar add:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `pyaralucky.github.io`
6. Once DNS has propagated and the certificate is issued, tick **Enforce HTTPS**.
7. Submit `https://emrkraft.com/sitemap.xml` in Google Search Console.

To preview the exported site locally: `npm run build && npx serve out`.

## Before launch checklist

- [ ] Review every `planned` flag in `src/content/` against the actual product.
- [ ] Confirm the contact email in `src/lib/site.ts` (`hello@emrkraft.com`).
- [ ] Have `/privacy` and `/terms` reviewed by legal counsel.
- [ ] Set the `NEXT_PUBLIC_WEB3FORMS_KEY` repository variable and send a test demo request.
- [ ] Point `NEXT_PUBLIC_APP_URL` at the live application once `app.emrkraft.com` exists.
