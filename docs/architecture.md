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
│   ├── Iridescence.tsx       # WebGL iridescence bg (lazy: next/dynamic)
│   ├── LightRays.tsx         # WebGL volumetric light rays (lazy: next/dynamic)
│   ├── LogoLoop.tsx          # Infinite logo carousel (lazy: next/dynamic)
│   └── shadcn components:
│       ├── Dock.tsx, TiltedCard.tsx, GlassSurface.tsx
├── contexts/         # React Context providers
│   └── LanguageContext.tsx
├── lib/
│   ├── constants.ts  # Portfolio data (skills, projects, courses, experience)
│   └── translations.ts  # EN/ID dictionary
└── public/images/certificates/  # Course certificate images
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
**Description:** 3-panel horizontal course carousel inside About section, full-viewport pinned.
- `src/components/HorizontalScroll.tsx` — standalone client component
- 3 panels: Intro (ghost text "COURSES / I'VE FINISH" + heading + description), Course 1, Course 2
- Panel 1 ghost text: SplitText `chars` reveal with `yPercent: -80`, random rotation, `back.out(1.2)` ease, scrub
- Panel 1 heading: SplitText `words` reveal with `y: 40`, `autoAlpha: 0`, scrub
- Panel 1 description: fade + slide `y: 20`, scrub
- Panel 2 & 3: ghost text (`course-base-text`) per-char random reveal with `yPercent: "random(-200, 200)"`, `rotation: "random(-20, 20)"`, `back.out(1.2)`, scrub
- Panel 2 & 3: course cards (TiltedCard + text content) fade + slide reveal, scrub
- Full-bleed: `marginLeft: calc(-50vw + 50%)`
- Mobile: disabled below 768px

**containerAnimation trigger rule — CRITICAL:**
- `containerAnimation` ScrollTriggers must use triggers with correct `offsetLeft` in the scrolling flex container.
- ❌ Do NOT use `position: absolute` elements as triggers — they have `offsetLeft: 0`, so `start: "left X%"` is unreachable (element only moves left, never reaches X% viewport position).
- ✅ Use parent panel elements (normal flow, correct offsetLeft) as triggers.
- ✅ `start`/`end` values must match the scroll direction: when scrolling left, positions decrease. Use values the element actually passes through (e.g., `start: "left 100%"`, `end: "left 20%"` for a panel entering from the right).

**Rationale:** `containerAnimation` allows individual per-char ScrollTriggers with native GSAP easing, random values, and staggered timing. Simpler and more performant than manual `onUpdate` loop.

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

## Experience Section — GSAP Scroll Stack
**Description:** Vertical card stacking effect using pure GSAP (no Lenis/ScrollStack dependency).
- `src/components/experience.tsx` — client component
- Section split: **heading outside** pin scope, **cards container pinned** via ScrollTrigger
- Single `gsap.timeline()` with `scrollTrigger: { pin: true, scrub: 1.5 }` — one ST to rule all
- Card 0: `scale: 0.93` at timeline position `0`
- Cards 1–5: `y: -(naturalStep - stackGap) * i` + `scale: 1 - i * 0.035` staggered via **position parameter** `(i-1) * 0.15 + 0.02`
- Each card: `position: relative; z-index: length - i; transform-origin: top center`
- `z-index: length - i` → card 0 (bottom, front) highest z, card 5 (top, back) lowest z — depth effect
- `transform-origin: top center` → scale compresses upward into stack
- Scroll distance calculated from total card compression + viewport padding
- Heading (`label` + `h2`) placed OUTSIDE the pinned container to free vertical space
- Mobile: disabled below 768px (native flow without stack effect)

**Sticky vs GSAP note:** `position: sticky` inside a ScrollTrigger-pinned (`position: fixed`) parent does NOT produce stacking — the fixed parent doesn't scroll, so sticky never transitions. GSAP `y` transform + z-index is the correct approach.

**Best practice applied:** Put ScrollTrigger on the **timeline** (top-level), not on tweens inside it. Use **position parameter** for staggering instead of individual `scrollTrigger.start` offsets per tween.

**Filter blur fromTo rule:** For CSS `filter: blur()` animation in GSAP, always use `tl.fromTo()` with explicit `fromVars: { filter: "blur(0px)" }`. GSAP `.to()` silently fails because computed `filter` is `"none"` (a string), which cannot interpolate to `"blur(4px)`. `fromTo()` provides a numeric start value GSAP can interpolate.

**Blur inversion (depth-of-field):** Blur applies to already-stacked cards, not incoming ones. As each new card enters, cards below it get progressively more blur: card j receives `blur((i-j)*0.8px)` when card i enters. This creates a depth-of-field effect where deeper cards are fuzzier. Incoming cards stay sharp.

**Rationale:** Pure GSAP removes Lenis dependency and avoids conflicts with other ScrollTrigger instances on the page. Timeline + position parameter gives precise, predictable sequencing that scrubs naturally with scroll.

## Lazy-Loaded WebGL Components (next/dynamic)
**Description:** Heavy WebGL/OGL components are lazy-loaded via `next/dynamic` with `ssr: false` to reduce initial bundle size and avoid blocking the main thread during hydration.

| Component | Used In | Lines | Why Lazy |
|-----------|---------|-------|----------|
| `Iridescence` | `hero.tsx`, `footer.tsx` | 140 | WebGL context creation blocks main thread ~50-200ms |
| `LightRays` | `about.tsx` | 456 | Below-fold WebGL volumetric rays |
| `LogoLoop` | `about.tsx` | 499 | Below-fold infinite carousel |

**Pattern:**
```tsx
import dynamic from "next/dynamic"
const Iridescence = dynamic(() => import("./Iridescence"), { ssr: false })
```

**Removed dead components** (never imported, ~1.8k lines): `MagicBento.tsx` (863), `Aurora.tsx` (211), `Silk.tsx` (152), `CountUp.tsx` (115), `pre-footer.tsx` (80).

**Rationale:** Reduces initial JS payload by ~1.8k lines. WebGL init deferred until component is in viewport (or near it via scroll). `ssr: false` prevents server-side rendering errors from WebGL canvas creation.

## SEO — Sitemap, Robots, Structured Data, OG Image
**Description:** SEO foundation using Next.js built-in file conventions and JSON-LD.

| Item | File | Purpose |
|------|------|---------|
| Sitemap | `src/app/sitemap.ts` | Crawl discovery — single URL entry |
| Robots | `src/app/robots.ts` | Allow all, point to sitemap |
| OG Image | `src/app/opengraph-image.tsx` | Dynamic 1200×630 PNG using `ImageResponse` |
| JSON-LD | `src/app/layout.tsx` (inline script) | Person + WebSite schema for rich results |
| Twitter Card | `src/app/layout.tsx` (metadata) | `summary_large_image` card |
| Dynamic `<html lang>` | `src/contexts/LanguageContext.tsx` (useEffect) | Syncs `document.documentElement.lang` on toggle |

**OG Image pattern:**
```tsx
export default function og() {
  return new ImageResponse(
    <div style={...}>{/* JSX rendered to PNG */}</div>,
    { width: 1200, height: 630 }
  )
}
```
No image file needed — rendered at request time by `@vercel/og` (bundled with Next.js).

**JSON-LD pattern:** Person + WebSite in a single `@graph` array, injected via `dangerouslySetInnerHTML` in the root layout. Data sourced from `src/lib/constants.ts` (personalInfo, socialLinks).

**Rationale:** Zero extra dependencies. File-convention routes for sitemap/robots/OG. JSON-LD is static data injected once. lang sync is a single useEffect line.
**Last updated:** 2026-06-19

## Security Headers
**Description:** Hardening applied via `next.config.ts` `async headers()`.

| Header | Value | Purpose |
|--------|-------|---------|
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `X-Frame-Options` | `DENY` | Prevents clickjacking |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Controls referrer leakage |

**Pattern:**
```ts
async headers() {
  return [{ source: "/(.*)", headers: [...] }]
}
```
**Rationale:** Minimal security baseline. Cloudflare provides additional headers at the edge.

## Deployment — systemd
**Description:** Production process managed by `systemctl --user` on the VPS.

Service file: `~/.config/systemd/user/porto-server.service`
- `WorkingDirectory`: `/home/aldo/Documents/web-porto`
- `PORT=3002`, `HOSTNAME=0.0.0.0`, `NODE_ENV=production`
- `Restart=on-failure` with 5s delay
- `WantedBy=default.target` (auto-start on user login)

**Commands:**
- Start: `systemctl --user start porto-server.service`
- Stop: `systemctl --user stop porto-server.service`
- Restart: `systemctl --user restart porto-server.service`
- Logs: `journalctl --user -u porto-server.service -f`
- Status: `systemctl --user status porto-server.service`

**Rationale:** systemd user mode matches cloudflared's service model, zero extra dependencies, survives reboots.
**Last updated:** 2026-06-19
