# Emmanuel Terlumun Gesa — Portfolio

A premium, minimalist‑editorial personal portfolio for **Emmanuel Terlumun Gesa** —
Digital Product Builder · Web Developer · Product Designer (Nigeria → Available
Worldwide). Built as a single‑page application with **Next.js (App Router)**,
**Tailwind CSS**, and **Framer Motion**.

> Monochrome palette + a single elegant accent (`#C6A87D`), oversized editorial
> typography, generous whitespace, soft depth, and smooth, intentional motion.

---

## 1. Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm run start    # serve the production build
```

Optional for faster production image optimization: `npm i sharp`.

---

## 2. Tech stack

| Concern            | Choice                                              |
| ------------------ | --------------------------------------------------- |
| Framework          | Next.js 14 (App Router, static export‑friendly)     |
| Styling            | Tailwind CSS 3 with CSS‑variable design tokens      |
| Animation          | Framer Motion 11                                    |
| Smooth scrolling   | Lenis (disabled under `prefers-reduced-motion`)     |
| Type — display     | **Clash Display** (Fontshare) → Space Grotesk fallback |
| Type — UI accents  | **Satoshi** (Fontshare)                             |
| Type — body        | **Inter** (Google Fonts)                            |

Fonts load from CDNs with a high‑quality fallback chain, so the site still looks
premium even if Fontshare is unreachable on a given network.

---

## 3. Website structure

A single scrolling page composed of numbered editorial sections:

```
01  Hero        Oversized "EMMANUEL GESA" backdrop · portrait · roles · tagline · CTAs
02  About       Story + animated professional timeline + stats
03  Work         Three selected projects, alternating left/right layouts
04  Services     Numbered, hoverable services list
05  Stack        Tools & technologies — edge‑to‑edge marquee + detail grid
06  Contact      Statement + email CTA + LinkedIn / GitHub / Email channels
    Footer       Wordmark signature, links, back‑to‑top
```

Plus three always‑present experience layers: a branded **EG loader**, a sticky
**minimal navbar** with scroll‑spy + progress rail, and a **custom cursor**
(pointer‑fine devices only).

---

## 4. File architecture

```
app/
  layout.tsx          Root layout, metadata, fonts, pre‑paint theme script
  page.tsx            Composition root (client) — orchestrates loader + sections
  globals.css         Tokens, base styles, fonts, grain, reduced‑motion rules
components/
  Loader.tsx          "EG" preloader: counter + monogram + panel reveal
  Navbar.tsx          Sticky nav, scroll‑spy, progress bar, mobile overlay
  SmoothScroll.tsx    Lenis provider + anchor interception
  Cursor.tsx          Trailing dot + expanding ring with hover labels
  sections/
    Hero.tsx          Parallax hero, oversized type, B/W portrait
    About.tsx         Story, timeline, stats
    Projects.tsx      Alternating project cards + CSS/SVG previews
    Services.tsx      Hoverable numbered list
    Stack.tsx         Marquee + tool grid
    Contact.tsx       Contact statement + channels
    Footer.tsx        Signature wordmark + links
  ui/
    RevealText.tsx    Masked word/line reveal primitive
    MagneticButton.tsx Magnetic, spring‑driven button/link
    SectionHeading.tsx Numbered eyebrow + large title + description
    ThemeToggle.tsx   Light/dark toggle (persisted)
lib/
  data.ts             All content: profile, nav, timeline, projects, services, tools
  motion.ts           Shared easings, variants, viewport config
public/
  me.jpg              Portrait (rendered grayscale → colour on hover)
legacy/               The previous static index.html concept, preserved
```

### Component hierarchy

```
<Home>
├─ <Loader/>                     (overlay, lifts away → start=true)
├─ <SmoothScroll/>               (Lenis, no DOM)
├─ <Cursor/>                     (fixed overlay)
├─ <Navbar/> ── <ThemeToggle/>
└─ <main>
   ├─ <Hero start>               RevealText · MagneticButton ×2
   ├─ <About>                    SectionHeading · timeline
   ├─ <Projects>                 SectionHeading · ProjectCard ×3
   ├─ <Services>                 SectionHeading · rows
   ├─ <Stack>                    SectionHeading · marquee · grid
   └─ <Contact>                  RevealText · MagneticButton · channels
   └─ <Footer/>
```

---

## 5. Color system

Tokens are defined as RGB triples in `globals.css` and consumed through Tailwind
semantic colors (`bg`, `surface`, `ink`, `muted`, `faint`, `line`, `accent`).
Dark mode swaps the same tokens under `.dark`.

| Token       | Light      | Dark       | Role                              |
| ----------- | ---------- | ---------- | --------------------------------- |
| `bg`        | `#FAF9F6`  | `#0A0A0A`  | Page background (warm paper / ink)|
| `surface`   | `#FFFFFF`  | `#141413`  | Cards, raised panels              |
| `ink`       | `#0C0C0B`  | `#F4F3EE`  | Primary text                      |
| `muted`     | `#5C5A54`  | `#A5A299`  | Secondary text                    |
| `faint`     | `#A8A49A`  | `#605E58`  | Tertiary / meta text              |
| `line`      | low‑alpha  | low‑alpha  | Hairline borders & rules          |
| `accent`    | `#C6A87D`  | `#C6A87D`  | The single elegant accent         |

Accent variants: `accent.soft #D8C2A1`, `accent.deep #A98959`. Selection
highlight and focus cues use the accent.

---

## 6. Type & spacing system

- **Fluid display scale** (`tailwind.config.ts`): `display-xl` (hero backdrop,
  up to ~13rem), `display-lg`, `display-md` (section titles) — all `clamp()`‑based
  so they scale smoothly from mobile to ultrawide.
- **Tracking**: `tracking-ultra (0.32em)` for uppercase eyebrows/labels.
- **Rhythm**: `py-section = clamp(6rem, 14vw, 11rem)` gives every section the same
  generous vertical breathing room. Container is `max-w-container (1320px)` with
  responsive horizontal padding.
- **Shadows**: `shadow-soft` and `shadow-lift` for subtle, layered depth.

---

## 7. Animation specifications

Shared easing `cubic-bezier(0.22, 1, 0.36, 1)` (“editorial”) is used everywhere
for a consistent, expensive‑feeling deceleration. All values live in `lib/motion.ts`.

| Effect                  | Where                | How                                                        |
| ----------------------- | -------------------- | ---------------------------------------------------------- |
| Custom loader           | `Loader`             | 0→100 counter, drawn monogram ring, panel slides up        |
| Text reveal             | `RevealText`         | Words/lines rise from behind an overflow mask, staggered   |
| Parallax (hero)         | `Hero`               | `useScroll` + `useTransform` on backdrop, portrait, fg     |
| Parallax (projects)     | `Projects`           | Each card visual translates on its own scroll progress     |
| Fade & slide‑in         | sections             | `fadeUp` variants triggered `whileInView` (once)           |
| Staggered lists/grids   | About, Stack, Contact| `stagger()` container variants                             |
| Magnetic hover          | `MagneticButton`     | Spring `useMotionValue` toward cursor                      |
| Hover micro‑interactions| Services, cards, links| sweeps, underline grow, arrow nudge, grayscale→colour    |
| Marquee                 | `Stack`              | CSS keyframe, duplicated track for seamless loop           |
| Scroll progress + spy   | `Navbar`             | `useScroll` spring bar + IntersectionObserver active link  |
| Custom cursor           | `Cursor`             | Spring‑lagged ring + instant dot, grows on interactives    |

**Performance:** transforms/opacity only (GPU‑friendly), `will-change` on moving
layers, `viewport={{ once: true }}` so animations don’t re‑run, observers cleaned
up on unmount, and a global `prefers-reduced-motion` short‑circuit (Lenis off,
loader instant, parallax neutralized). Target is a steady 60fps on mobile.

---

## 8. Wireframes (ASCII)

**Desktop hero**
```
┌───────────────────────────────────────────────────────────┐
│ EG  Emmanuel Gesa     02 03 04 05 06            ☀/☾         │
│                                                            │
│                     ┌──────────┐  ● Available              │
│   E M M A   N U E L │ portrait │  N U E L                  │
│                     └──────────┘                           │
│            DIGITAL PRODUCT BUILDER · WEB DEV · …            │
│              I design and build modern websites…           │
│              [ View Projects → ]  [ Let's Collaborate → ]   │
│                          scroll ↓                          │
└───────────────────────────────────────────────────────────┘
```

**Desktop project (alternating)**
```
┌──────────────────────────┐     01 — E‑COMMERCE      2025
│  browser‑mock preview     │     Wilmer Construction…
│  [tag][tag][tag]  ● Live  │     summary copy…
└──────────────────────────┘     [chip][chip][chip]
        (next card mirrors: text left, visual right)
```

**Mobile (single column)**
```
┌───────────────┐   Stacked: nav → portrait → roles → tagline
│ EG        ☀ ≡ │   → CTAs → about → timeline → projects (stacked)
│  [ portrait ] │   → services → marquee → tools grid → contact
│  tagline…     │   Hamburger opens a full‑screen overlay menu.
│ [View][Let's] │
└───────────────┘
```

---

## 9. Editing content

All copy and data live in **`lib/data.ts`** — profile, nav, timeline, the three
projects (title, category, features, tags), services, and the tool list. Update
there and the UI follows. Replace `public/me.jpg` to swap the portrait; the
monogram “EG” is used as the brand mark throughout if no portrait is desired.

> **Set before publishing:** real `socials.linkedin` / `socials.github` URLs in
> `lib/data.ts` (currently placeholders), and the `metadataBase` domain in
> `app/layout.tsx`.

---

## 10. Awwwards‑quality notes (and the usability guardrails)

What pushes it toward award‑level while staying fast and usable:

- **One idea, executed precisely** — monochrome + a single accent, oversized type,
  and a lot of negative space read as intentional, not empty.
- **Consistent motion language** — every transition shares one easing and timing
  family, so the site feels authored rather than assembled.
- **Signature moments** — the EG preloader, the masked text reveals, the magnetic
  CTAs, and the grayscale→colour portrait give memorable “details.”
- **Restraint** — animations trigger once, never block reading, and respect
  `prefers-reduced-motion`. Smooth scroll is inertial but not disorienting.
- **Real performance** — static output, transform/opacity‑only animation, lazy
  in‑view triggers, CSS/SVG project previews instead of heavy screenshots.
- **Accessibility** — semantic landmarks, `aria-label`s, keyboard‑navigable nav,
  visible focus via the accent, and reduced‑motion fallbacks.

---

### Notes

- The previous static concept is preserved under `legacy/` and is not part of the
  Next.js app.
- Dependencies are pinned to the latest patched **Next 14.2.x**. A later major
  (Next 16) would clear the remaining advisory range but is a breaking migration
  outside this build’s scope.
```
