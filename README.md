# S Kalirajan — Portfolio

AI-styled, animated, multipage portfolio built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis · react-icons**.

## Run

Requires **Node 18.18+** (Node 20/22 recommended — see `.nvmrc`).

```bash
nvm use 22
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Pages

| Route | What's there |
|---|---|
| `/` | Hero with cartoon dev avatar + parallax tech bubbles, tech marquee, animated counters, expertise bento, live architecture diagram, sticky-stacking featured projects, journey, AI teaser |
| `/about` | Holographic tilt ID card, story, principles, education timeline, certifications, soft skills |
| `/experience` | Cartoon team illustration, impact counters, scroll-drawn timeline with expandable roles |
| `/projects` | Filterable (SaaS / Web / Desktop) tilt cards with generated cartoon app covers |
| `/projects/[slug]` | Case study: metrics, contributions, animated request-flow pipeline, prev/next |
| `/skills` | Orbiting tech "solar system", filterable skill matrix, proficiency rings, integrations |
| `/contact` | Animated mail cartoon, copy-to-clipboard cards, validated form (opens mail client pre-filled) |

## Global UX

- **Kali.AI** chat assistant (bottom-right) — answers from resume data with streamed replies; no API key needed
- **Command palette** — `Ctrl/⌘ + K`
- Terminal boot preloader (once per session), page-transition curtain, scroll progress bar
- Interactive neural-network particle background, aurora glow, custom cursor, magnetic buttons
- Lenis smooth scroll; honours `prefers-reduced-motion`
- SEO: metadata, JSON-LD Person schema, `sitemap.xml`, `robots.txt`, favicon

## Editing content

Everything lives in **`lib/data.ts`** — profile, stats, skills, experience, projects, education, certifications.
Tech icons/colours are mapped in **`lib/tech.tsx`**. AI answers are in **`components/ai/knowledge.ts`**.

**To do before publishing**
- Set your real LinkedIn URL in `lib/data.ts` → `profile.linkedin`
- Set `NEXT_PUBLIC_SITE_URL` (e.g. on Vercel) so sitemap/OG URLs are correct
- Replace `public/Kalirajan_Resume.pdf` whenever the resume changes

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com) — zero config.
