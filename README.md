# AnyLabs — Portfolio of Mohammed Nasser

Personal portfolio site, live at **[me.anylabs.dev](https://me.anylabs.dev)**.

Backend Engineer — reliable APIs, full-stack products, well-tested systems.

## Features

- **Four client-side routes** — Home, Projects, About, Contact (React Router SPA).
- **Contact form with zero backend** — a Cloudflare Forms _site form_ gated by a Cloudflare Turnstile widget; submissions land in the Cloudflare dashboard.
- **Fully static SEO** — Open Graph + Twitter Card tags, JSON-LD `Person` schema, canonical URL, `robots.txt`, and a hand-maintained `sitemap.xml`, all served from the static shell.
- **Share cards** — `og-image.png` (1200×630) for social previews.
- **Analytics** — Cloudflare Web Analytics, injected automatically by Pages.
- **Design system** — Tailwind CSS v4 tokens (warm paper palette, Geist + Habibi type, subtle rise animation) defined CSS-first in a single `@theme` block.

## Stack

| Layer         | Tech                                                      |
| ------------- | --------------------------------------------------------- |
| Framework     | React 19 + TypeScript (strict)                            |
| Build tool    | Vite 6                                                    |
| Styling       | Tailwind CSS 4 (CSS-first, no config file)                |
| Routing       | React Router 7                                            |
| Forms         | react-hook-form + @marsidev/react-turnstile               |
| Icons / fonts | lucide-react; Geist Variable + Habibi via @fontsource     |
| Lint / format | ESLint (flat config) + Prettier (with tailwindcss plugin) |
| Hosting       | Cloudflare Pages                                          |

## Quick Start

Requires **Node 20+** (LTS).

```bash
npm install
npm run dev        # dev server (bound to --host for device testing)
npm run build      # type-check + production build → dist/
npm run preview    # preview the production build
npm run lint       # ESLint
npm run format     # Prettier (writes)
```

Run `npm run lint` and `npm run build` before committing.

## Project Structure

```
├── index.html            # SPA shell + static SEO head (meta, OG, Twitter, JSON-LD)
├── vite.config.ts        # react + tailwindcss plugins; "@" → ./src alias
├── public/
│   ├── og-image.png      # 1200×630 social share card
│   ├── robots.txt
│   ├── sitemap.xml       # 4 URLs; lastmod maintained by hand
│   └── _redirects        # "/*  /index.html  200" — SPA fallback
└── src/
    ├── main.tsx          # Entry point
    ├── App.tsx           # Router + Nav/main/Footer shell
    ├── index.css         # Tailwind v4 @theme tokens + fonts
    ├── components/
    │   ├── Nav.tsx
    │   └── Footer.tsx
    ├── lib/
    │   ├── site.ts       # Single source of truth: site + socials constants
    │   └── cn.ts         # Classname joiner
    └── pages/
        ├── Home.tsx      # Hero + snapshot card + "Work with" chips
        ├── Projects.tsx  # Selected projects
        ├── About.tsx     # Bio, experience, education, skills, certs
        └── Contact.tsx   # Cloudflare Forms site form + Turnstile
```

## Content

All page copy lives at the top of each page component. Global values (name, role, email, phone, tagline, URLs) live in `src/lib/site.ts` — the single source of truth.

## Deployment (Cloudflare Pages)

- **Build command:** `npm run build`
- **Output directory:** `dist/`
- **SPA fallback (required):** set the Pages route `/*` → `/index.html`, or keep `public/_redirects` containing `/*  /index.html  200` — refreshing on `/about` or any deep link 404s without it.
- Internal navigation uses React Router `<Link>`; never raw `<a href>` for routes.
- The CF Web Analytics beacon is auto-injected by Pages — do not hand-add it to `index.html`.

## More

- GitHub: [github.com/mohammededris](https://github.com/mohammededris)
- LinkedIn: [linkedin.com/in/mohammed-nasser-4752bb24b](https://www.linkedin.com/in/mohammed-nasser-4752bb24b/)
