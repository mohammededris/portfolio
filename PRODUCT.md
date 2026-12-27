# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: recruiters and engineering managers evaluating Mohammed Nasser for backend or full-stack engineering roles and internships. They visit `me.anylabs.dev` to verify his technical fundamentals, production experience, and ability to ship reliable systems end-to-end, then decide whether to reach out for an interview or conversation.

Secondary audience (incidental): peers, developers, and collaborators exploring his shipped projects.

## Product Purpose

`me.anylabs.dev` is the personal engineering portfolio of Mohammed Nasser (Mohammed Nasser Abdallah Edris), a backend engineer based in Cairo, Egypt. It gives hiring teams a concise, verifiable overview of his work—selected shipped projects with real usage metrics, internship experience, education, skills, and direct contact paths—so they can quickly assess fit and get in touch.

Success means a technical reviewer or recruiter can understand his stack, see concrete proof of shipped software, and contact him (by email or the contact form) with minimal friction.

## Positioning

**Personal engineering portfolio** under the umbrella brand **AnyLabs**—not an agency or commercial studio. Unlike generic student portfolios that only list coursework or toy clones, Mohammed leads with live, deployed systems with measured real-world usage (3,000+ WhatsApp notifications delivered via MUSTCapacity, 600+ Azure AI API requests processed via MUSTScheduleMaker), backed by tested backend engineering work (JWT authentication, input normalization, Jest/Supertest suites) at Meta Software.

## Operating Context

- Evaluated in quick recruiting/hiring passes alongside your resume, GitHub, and LinkedIn.
- Shared as a link on resumes, applications, LinkedIn profiles, and social previews (`og-image.png`).
- Includes structured data (`Person`, `WebSite`, `FAQPage` JSON-LD), `robots.txt`, `sitemap.xml`, and `llms.txt` for search engines and AI crawlers.

## Capabilities and Constraints

- **Live domain & hosting:** `me.anylabs.dev` hosted on **Cloudflare Pages** with SPA fallback (`/*` → `/index.html` via `public/_redirects`).
- **Routes:** `/` (Home), `/projects` (Selected work), `/about` (Bio, experience, education, skills, certifications), `/contact` (Cloudflare Forms site form + Turnstile). Internal navigation must use React Router `<Link>`.
- **Zero-backend contact form:** Cloudflare Forms site form (`action="/"`, `data-turnstile-action`) gated by Cloudflare Turnstile (`@marsidev/react-turnstile`). No server-side form handling or external form services.
- **Analytics:** Cloudflare Web Analytics via dashboard auto-injection. Never hand-add the analytics snippet to `index.html`.
- **Single source of truth:**
  - `src/lib/site.ts` holds canonical global constants (`name`, `role`, `email`, `phone`, `location`, `tagline`, `url`, `ogImage`, `turnstileSiteKey`, `socials`). `index.html` repeats `url` and `ogImage` literals and must stay in sync.
- **Static SEO:** Root `index.html` carries Open Graph, Twitter Card, canonical URL, and JSON-LD schema; per-route meta tags are out of scope for the SPA shell. Static files in `public/` bypass the SPA fallback.
- **Undecided / future:** Meta Software location/remote status, Benago's growing feature set, certification dates, and IEEE MUST Student Branch date range/contribution are not yet recorded.

## Brand Commitments

- **Name:** Mohammed Nasser; personal portfolio under **AnyLabs** (`me.anylabs.dev`).
- **Contact:** `mohammededris@anylabs.dev` (alt: `mohammededris139@gmail.com`), `+20 114 588 9968`, Cairo, Egypt.
- **Voice:** Direct, grounded, and readable—plain engineering language focused on maintainability and reliability (e.g., "code that the next developer can read, and systems that stay calm under load").
- **Profiles:** GitHub (`https://github.com/mohammededris`), LinkedIn (`https://www.linkedin.com/in/mohammed-nasser-4752bb24b/`).
- **Existing assets:** Favicons (`public/favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`), social share card (`public/og-image.png`, 1200×630).

## Evidence on Hand

- **Experience:**
  - Backend Engineering Intern at **Meta Software** (Sep 2026–Present) — JWT authentication middleware and protected routes, TypeScript phone/email normalization utilities, Jest & Supertest unit/integration tests.
- **Education:**
  - B.Sc. in Computer and Software Engineering, **Misr University for Science and Technology (MUST)**, Cairo, Egypt (2022–2027).
- **Selected Projects (complete record for now):**
  - **MUSTCapacity** (2025) — Seat availability notification system (`https://mustcapacity.anylabs.dev/`). Express.js, MongoDB, React, Clerk, WhatsApp API. **3,000+ notifications sent.**
  - **MUSTScheduleMaker** (2025) — AI-powered course schedule maker (`https://mustschedulemaker.anylabs.dev/`). Express.js, MongoDB, React, Azure AI Foundry. Deployed on Microsoft Azure; **600+ API requests processed.**
  - **Benago** (2026) — Online courses platform for a client (`https://benago-landing-page.vercel.app/`). React, Express.js, MongoDB, Clerk. In active development.
- **Certifications:** React Web Development (DEPI, Round 1), DevOps (DEPI, Round 4), DevOps Training (Telecom Egypt / WE).
- **Absences (do not fabricate):** No client testimonials, salary/rate info, project screenshots, or additional case studies are currently supplied.

## Product Principles

1. **Evidence over claims:** Lead with live links, real usage numbers (3,000+ notifications, 600+ API requests), and concrete engineering tasks rather than generic adjectives.
2. **Scannable for hiring reviewers:** Keep routes focused so a recruiter can verify role fit, stack, experience, and contact info in seconds.
3. **Calm, zero-bloat reliability:** Prefer static, fast, dependency-light architecture (Cloudflare Pages, Turnstile, auto-injected analytics) over unnecessary backend complexity.
4. **Single-source accuracy:** Keep global constants synchronized between `src/lib/site.ts` and `index.html`; never invent metrics, testimonials, or unconfirmed claims.

## Accessibility & Inclusion

No formal compliance standard is currently established. Preserve semantic HTML, proper heading hierarchy, `<noscript>` fallback content, keyboard-accessible navigation and forms, and readable contrast.
