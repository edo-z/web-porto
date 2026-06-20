# Session 006 — Ghost Year Overlay + GSAP Blur Fix

## Objective
Add ghost year text overlay to experience stack cards, fix blur effect on stacked cards.

## Completed
- Added ghost year overlay (`absolute inset-0`, `mix-blend-screen`, gradient mask, `22vw` text) behind each experience card
- Fixed GSAP blur effect: `tl.to()` → `tl.fromTo()` with explicit `fromVars: { filter: "blur(0px)" }` — GSAP can't interpolate `filter` when computed style returns `"none"`; `fromTo()` provides explicit start value
- Blur values: `i * 0.8px` per card index (0.8px → 4px)
- Added `willChange: 'filter'` to card `style` for browser paint optimization

## Decisions Made
- Use `tl.fromTo()` instead of `tl.to()` for CSS `filter` blur animation — GSAP cannot interpolate from computed `"none"` to `"blur(Xpx)"`, causing the animation to silently fail
- `fromTo()` with explicit `{ filter: "blur(0px)" }` gives GSAP a numeric start value it can interpolate

## Files Modified
- `src/components/experience.tsx` — ghost year overlay markup, fromTo filter fix

## Promote to docs/
- [x] GSAP `fromTo()` for filter blur → `docs/architecture.md` ✓ promoted session-006
