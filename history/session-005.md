# Session 005 — Horizontal Scroll Fix + Experience Section Overhaul

## Objective
Fix horizontal scroll text reveal animation, update experience section with real CV data and scroll stack effect.

## Completed

### HorizontalScroll.tsx
- Fixed `containerAnimation` ScrollTriggers: absolutely positioned `.course-base-text` elements had `offsetLeft = 0`, making `start: "left 80%"` unreachable. Switched to panel elements as triggers with correct offset values.
- Added panel 1 (Intro) text reveals: ghost text chars (`yPercent`, rotation), heading words (`y`, `autoAlpha`), description (fade+slide).
- Restored per-char random reveal for panels 2&3 (`yPercent: random(-200, 200)`, `rotation: random(-20, 20)`).
- Fixed `<p>` → `<div>` for `.course-base-text` (invalid HTML: `<div>` inside `<p>` was auto-closed by browser, breaking absolute/flex layout).
- Replaced `next/image` with `TiltedCard` for course card images.

### Experience Section
- Replaced 4 placeholder tech entries with 6 real CV entries (Industri/Riset/Organisasi/Teknis).
- Added `type` field and `ExperienceType` to data model.
- Added type badge display in timeline/stack cards.
- Replaced ScrollStack (lenis + react-bits) with pure GSAP timeline approach.
- Installed then uninstalled `lenis` + deleted `ScrollStack.tsx`.
- GSAP scroll stack: single `gsap.timeline()` with `pin` + `scrub` + position parameter staggering.
- Heading moved outside pin scope.
- z-index fix: `experience.length - i` for proper depth ordering.

## Decisions Made
- Use timeline + position parameter instead of individual ScrollTriggers per card (follows GSAP best practice).
- `position: sticky` does not work inside ScrollTrigger-pinned (`position: fixed`) containers — GSAP `y` transform is correct approach.
- Heading stays outside `panelsRef` to avoid taking vertical space during pin.
- `zIndex: length - i` → card 0 (front, large) highest, card 5 (back, small) lowest.

## Files Modified
- `src/components/HorizontalScroll.tsx` — full rewrite of animations, TiltedCard, `<p>`→`<div>`
- `src/components/experience.tsx` — data replacement + GSAP scroll stack
- `src/lib/constants.ts` — 6 real experience entries with `type` field
- `src/lib/translations.ts` — 6 EN + 6 ID descriptions for new entries

## Files Created
- `src/components/ScrollStack.tsx` (from react-bits, then deleted)

## Files Deleted
- `src/components/ScrollStack.tsx`
- `node_modules/lenis` (uninstalled)

## Promote to docs/
- [x] HorizontalScroll containerAnimation fix → `docs/architecture.md` ✓ promoted session-005
- [x] Experience GSAP scroll stack pattern → `docs/architecture.md` ✓ promoted session-005
- [x] Project structure update → `docs/architecture.md` ✓ promoted session-005

## Open Items
- Real project screenshots (replace picsum.photos placeholders in projects section)
- `category` field for project objects (data-driven grouping)
- Mobile responsiveness polish across sections

## Next Session Should Start With
Polish remaining sections or add real content to projects.
