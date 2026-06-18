# Architecture — web-porto

Personal portfolio website using Next.js App Router.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Cloudflare Tunnel → localhost:3002

## Project Structure
```
src/
├── app/              # App Router pages & layouts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/       # Section & UI components
│   ├── hero.tsx, about.tsx, projects.tsx, experience.tsx
│   ├── contact.tsx, footer.tsx, header.tsx
│   ├── HorizontalScroll.tsx  # GSAP horizontal scroll + SplitText
│   └── Iridescence.tsx       # WebGL iridescence bg
├── lib/
│   ├── constants.ts  # Portfolio data (skills, projects, etc.)
│   └── translations.ts  # EN/ID dictionary
└── shadcn/           # Installed shadcn/ui + react-bits components
    ├── Aurora.tsx, Dock.tsx, TiltedCard.tsx, LogoLoop.tsx
    ├── LightRays.tsx, MagicBento.tsx, GlassSurface.tsx
    └── ...
```

## Deployment
- Local: `npm run dev` on port 3002
- Production: `npm run build && npm run start`
- URL: https://its.aldozeno.my.id

## i18n — Language Toggle EN/ID
**Description:** React Context-based i18n without external libraries.
- `src/contexts/LanguageContext.tsx` — Provider + `useLanguage()` hook exposing `t()`, `ta()`, `lang`, `setLang`
- `src/lib/translations.ts` — Dictionary `Record<Lang, Record<string, string | string[]>>`
- Lang: `'en' | 'id'`, default `'en'`
- Dock item with `IoLanguage` icon toggles language
**Rationale:** Lightweight, no extra deps, fits portfolio scale.
**Constraints:** Server components don't re-render on lang change (only client children).

## GSAP Horizontal Scroll + SplitText
**Description:** Pinned horizontal 3-panel section inside About with per-character text animation.
- `src/components/HorizontalScroll.tsx` — standalone client component
- `gsap.to(panels, { x, ease: "none" })` + `ScrollTrigger` with `pin`, `scrub` — container tween
- SplitText chars animated via per-char `gsap.from()` with `containerAnimation: scrollTween`
- Random per-char: `yPercent: "random(-200, 200)"`, `rotation: "random(-20, 20)"`, `ease: "back.out(1.2)"`, `opacity: 0`
- Forward & reverse automatic (ScrollTrigger scrub handles both directions)
- Full-bleed: `marginLeft: calc(-50vw + 50%)`
- Mobile: disabled below 768px (`window.innerWidth < 768`)
**Rationale:** `containerAnimation` allows individual per-char ScrollTriggers with native GSAP easing, random values, and staggered timing. Simpler and more performant than manual `onUpdate` loop.

## MagicBento Customization
**Description:** `@react-bits/MagicBento-TS-TW` installed and customized for A-SCADA project showcase.
- `src/components/MagicBento.tsx` — bento grid with particles, tilt, magnetism, border glow, spotlight
- Modifications made:
  - Added `cards?: BentoCardProps[]` prop to override default cardData
  - Added `children?: React.ReactNode` prop for custom grid content
  - Added `customContent`, `gridSpan`, `gridRow` to `BentoCardProps` for flexible layout
  - Exported `ParticleCard`, `GlobalSpotlight`, `BentoCardGrid` subcomponents
  - Changed default glow color: `'59, 130, 246'` (#3b82f6 blue)
  - Simplified grid CSS: removed nth-child layout, 3-col responsive grid
- **Rationale:** Bento grid with hover particles and spotlight creates engaging project showcase. Custom `cards` prop makes data-driven without modifying source.

## Projects Section — Row-Based Category Layout
**Description:** `src/components/projects.tsx` — redesigned as 4 category rows with zigzag alignment, iridescence background, decorative ghost text, and per-card spotlight hover.

**Layout (per Excalidraw):**
- Full-section `absolute inset-0 z-0` Iridescence background
- Ghost text "PROJECTS" behind content (`21vw`, `scale-y-110`, `mix-blend-screen`, gradient mask)
- 4 category rows: Current Project | AI/ML | IoT | PLC
- Each row: glass card label (left/right) + 2-column project card sub-grid (opposite side)
- Zigzag via `flex-row-reverse` on odd rows
- Desktop: labels are `sticky top-24 self-start`, glass card style (`border white/10`, `backdrop-blur-sm`, radial gradient decorations)
- Mobile: stacks vertically (single column)

**Project card pattern:**
- Image background (picsum.photos/seed/{slug} — placeholders)
- Dark gradient overlay (`from-black/60 via-black/40 to-black/80`)
- Spotlight mouse-follow via CSS custom properties: `--spot-x`, `--spot-y`, `--spot-opacity`
- Tech tags + arrow button bottom-right
- Single-card rows span full sub-grid width (`gridColumn: '1 / -1'`)
- Multi-card rows auto-place in 2-column grid

**Data model** (`src/lib/constants.ts`):
```typescript
interface Project {
  title: string
  slug: string
  description: string
  tech: string[]
  tier: 'recent' | 'best' | 'normal'
  image: string
  badge: string
  year: string
}
```
- 10 placeholder projects with creative names
- `tier` field drives card sizing (recent: 420px, normal: 300px)
- Translations in `src/lib/translations.ts` per index (0–9)

**Rationale:** Row-based category layout groups related projects visually. Zigzag creates rhythm. Spotlight and iridescence provide depth without heavy dependencies (no Three.js — GhostCursor rejected for bundle size).

## Color Scheme — Blue Accent (#3b82f6)
**Description:** Accent changed from gold (#c9a84c) to blue (#3b82f6). Hover: #60a5fa.
- Applied globally across all components via `text-[#3b82f6]` Tailwind classes
**Rationale:** Matches the blue-tone hero background (Iridescence / Silk).
**Last updated:** 2026-06-17
