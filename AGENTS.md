# AGENTS.md

## Project

AnyLabs portfolio — a personal portfolio site for Mohammed Nasser.

- **Live domain:** `me.anylabs.dev`
- **Hosting:** Cloudflare Pages
- **Stack:** React SPA built with Vite, TypeScript, React Router, Tailwind CSS
- **Lint/format:** ESLint + Prettier

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — production build, output in `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
- `npm run format` — run Prettier
- Run `npm run lint` and `npm run build` before marking any task done.

## Routing

React Router with these routes:

- `/` — home (hero)
- `/projects` — projects
- `/about` — about
- `/contact` — contact

The site is deployed as a hosted path on Cloudflare Pages, so all navigation must use client-side links (React Router `<Link>`), never raw `<a href>` for internal routes, and must work when the page is reloaded at any route (SPA fallback is handled at the host, see below).

## Deployment

- Hosted on **Cloudflare Pages** at `me.anylabs.dev`.
- Build command: `npm run build`
- Build output directory: `dist`
- Pages settings must include an SPA fallback route: `/*` -> `/index.html` (required for React Router; without it, refreshing on `/about` returns 404).

## Analytics

- Cloudflare **Web Analytics** is enabled via dashboard auto-injection: Workers & Pages → the `anylabs` project → **Metrics** → **Enable** under _Web Analytics_. The beacon is auto-injected into the served HTML on every deploy.
- Never hand-add the analytics snippet to `index.html` — the auto-injected beacon is the single source, and this only works because the domain is proxied through Cloudflare (it already is).
- Verify after enabling: the live page source at `https://me.anylabs.dev` should contain the injected Cloudflare web analytics `<script>` tag, and the project's Analytics tab should start recording visits.

## SEO

- Static SEO files in `public/` are copied verbatim to `dist/` and served at the site root (they bypass the SPA fallback):
  - `public/robots.txt` — allows all crawlers, points at the sitemap.
  - `public/sitemap.xml` — hardcoded entries for `/`, `/projects`, `/about`, `/contact`; update `lastmod` when pages change.
  - `public/og-image.png` — 1200×630 share card for social sharing.
- The `index.html` `<head>` carries Open Graph + Twitter Card tags, a canonical URL, and a JSON-LD `Person` schema (name, jobTitle, location, email, sameAs GitHub/LinkedIn).
- Canonical values — `url` and `ogImage` — live in `src/lib/site.ts`. `index.html` is plain HTML and cannot import that constant, so it repeats the same literal values; keep them in sync when either changes.
- Per-route meta tags are intentionally out of scope (SPA limitation — crawlers only see the root `index.html` tags).

## Contact form

- The `/contact` form is a **Cloudflare Forms** site form (form action `/`, `data-turnstile-action`, Turnstile widget via `@marsidev/react-turnstile`). No backend, no serverless function.
- Never add server-side form handling or external form services.

## Conventions

- TypeScript only (no `.js` source files).
- Tailwind CSS for all styling; no CSS-in-JS, no separate design system.
- Keep components small and colocated with where they are used unless shared.
- No comments unless the user asks for them.
- Do not change the deploy target, domain, or router setup without asking.
