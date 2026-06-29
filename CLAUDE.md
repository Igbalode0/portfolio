# CLAUDE.md

Guidance for working in this repository.

## What this is

A single‑page personal portfolio for **Emmanuel Terlumun Gesa** built with
**Next.js 14 (App Router) + Tailwind CSS + Framer Motion**. Minimalist editorial
style: monochrome palette, one accent (`#C6A87D`), oversized typography, smooth
intentional motion. See `README.md` for full design + animation specs.

## Commands

```bash
npm install
npm run dev      # dev server (http://localhost:3000)
npm run build    # production build (static)
npm run start    # serve production build
npm run lint     # next lint
```

After a production `build`, restart `next start` from scratch — rebuilding while a
server is running invalidates its hashed chunks and yields an unstyled page.

## Architecture

- `app/` — App Router. `layout.tsx` (metadata, fonts, pre‑paint theme script),
  `page.tsx` (client composition root), `globals.css` (design tokens + base).
- `components/` — top‑level experience pieces (Loader, Navbar, SmoothScroll,
  Cursor) and `sections/` (Hero, About, Projects, Services, Stack, Contact,
  Footer). Reusable primitives in `components/ui/`.
- `lib/data.ts` — **all content lives here** (profile, nav, timeline, projects,
  services, tools). Edit content here, not in components.
- `lib/motion.ts` — shared Framer Motion easings, variants, and viewport config.
- `public/me.jpg` — portrait. `legacy/` — the prior static `index.html` concept.

## Conventions

- Design tokens are CSS variables in `globals.css`, surfaced as Tailwind semantic
  colors (`bg`, `surface`, `ink`, `muted`, `faint`, `line`, `accent`). Use these,
  not raw hex, so light/dark stays consistent.
- Animate transform/opacity only; add `will-change` on moving layers; trigger
  in‑view animations with `viewport={{ once: true }}`; always honor
  `prefers-reduced-motion`.
- Most section components are `"use client"` because of motion/hooks.

## Before publishing

- Replace placeholder `socials.linkedin` / `socials.github` in `lib/data.ts`.
- Set the real domain in `metadataBase` (`app/layout.tsx`).
