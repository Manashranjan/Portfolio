# Portfolio — Project Brief

Personal portfolio for an AI researcher / software engineer. The site must read as genuine
and authentic — real content the owner actually wrote, not filler. Nothing on the site should
imply achievements, publications, writing, or quotes that aren't real.

## Stack

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Tailwind CSS v4
- Framer Motion
- shadcn/ui (Radix + Lucide, "Nova" preset)
- Lucide React for icons, `react-icons/fa6` for brand glyphs Lucide doesn't ship (GitHub,
  LinkedIn, X)
- next-themes for dark mode

Note: `create-next-app@latest` defaults to Next.js 16 — this project is intentionally pinned
to Next 15 (see `package.json`). Don't let tooling upgrade it without asking.

## Design Philosophy

Inspired by OpenAI, Vercel, Linear, Notion, Anthropic, Perplexity, Vizuara.ai — minimal,
elegant, trustworthy, intelligent. No flashy/gaming/cyberpunk/cluttered patterns. Every
animation should feel calm; motion is a supporting signal, never the main event.

## Color System

| Token | Value |
|---|---|
| Background (primary) | `#FFFFFF` |
| Background (secondary) | `#FFF7FB` |
| Accent gradient | white → light pink → soft rose → white |
| Primary accent | `#EC4899` |
| Secondary accent | `#F472B6` |
| Text (primary) | `#111827` |
| Text (secondary) | `#6B7280` |

Cards: glassmorphism, soft shadows, `rounded-2xl`, backdrop blur. Dark mode is a first-class
requirement (next-themes) — every custom color needs a dark-mode counterpart, not just an
inverted background.

## Background System

Site-wide fixed backdrop: four slowly drifting pink/violet/blue blobs plus faint grain, on
`#07060d` in dark mode. Cards are glass (`.glass`, `.glass-strong` in `globals.css`); accents are
a pink→violet gradient. Keep motion calm and honour `prefers-reduced-motion`.

## Typography

Geist as primary font. Headings bold/large/well-spaced, gradient where appropriate. Body text
optimized for comfortable reading (line-height, measure).

## Site Map (App Router)

Deliberately small — four pages. Don't add more without being asked; the owner explicitly
cut Research, Publications, and Blog because there wasn't real content to fill them and a
longer site with empty-feeling pages was worse than a short honest one.

- `/` — Home: hero (photo, name, current position, projects/resume/social links) → Research
  interests → Experience (hidden if empty) → Education (hidden if empty) → Featured Projects
  (hidden if none are marked `featured`) → Skills → Contact CTA
- `/about` — short biography + personal interests, both empty until the owner writes them
- `/projects` — cards with: image, title, description, problem statement, solution,
  architecture, tech stack, challenges, results, GitHub/live-demo/docs links, research impact.
  Empty state shown until real projects are added.
- `/contact` — form + email, LinkedIn, GitHub, Google Scholar, ORCID, resume download,
  location, social icons

## Cross-Cutting Requirements

**SEO**: per-page metadata, Open Graph, Twitter cards, JSON-LD structured data, sitemap.xml,
robots.txt, canonical URLs.

**Performance**: target Lighthouse 95+. `next/image` everywhere, route-level code splitting,
lazy/dynamic imports for heavy client components, Server Components by default — mark
`"use client"` only where interactivity requires it.

**Accessibility**: WCAG-compliant, full keyboard nav, visible focus states, ARIA labels,
semantic HTML. Motion must respect `prefers-reduced-motion`.

**Code quality**: TypeScript everywhere (no `any` escape hatches), component-driven
architecture, shared animation variants instead of copy-pasted Framer Motion configs,
consistent naming, ESLint clean.

**Extras**: dark mode toggle, ⌘K command palette, animated loading state, custom 404, scroll
progress indicator, back-to-top button.

## Content Data — no fabricated content, ever

Projects, experience, and education live in `src/data/*.ts` as typed arrays. **These start
empty on purpose.** Never invent placeholder achievements, fake co-authors, fake quotes/
testimonials, fake employers, or fake publication venues to make the site "look fuller" —
an empty section with an honest empty state is correct until the owner adds real content.
`src/lib/site-config.ts` is the single source of truth for name/bio/links — still contains
some placeholder values (`example.com` URLs, `yourusername` links) the owner needs to swap in.

## Non-Goals

Don't re-add Research, Publications, or Blog pages, MDX tooling, testimonials, or an
achievements/awards section unless the owner explicitly asks — they were removed for being
inauthentic filler, not by accident. Don't over-animate: this is a personal portfolio, not a
product landing page.
