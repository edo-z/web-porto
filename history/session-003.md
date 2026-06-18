# Session 003 — Projects Section Redesign

## Objective
Replace old projects section with Excalidraw-specified row-based category layout: iridescence bg, ghost text, glass card headers, spotlight hover, zigzag pattern.

## Completed
- 10 placeholder projects in `constants.ts` with `tier`, `image`, `slug`, `tech`, `badge` fields
- Translations for all 10 projects (EN/ID)
- Iridescence as full-section base background
- Ghost text "PROJECTS" behind content (21vw, mix-blend-screen, gradient mask)
- Spotlight mouse-follow effect (CSS custom properties `--spot-x`, `--spot-y`, `--spot-opacity`)
- Row-based layout: 4 groups (Current Project, AI/ML, IoT, PLC) each with glass card category label + project card sub-grid
- Zigzag pattern: even rows label-left/cards-right, odd rows label-right/cards-left
- Simplified card spans in sub-grid (single-card groups get full width)
- Cleaned up unused `layoutMap` variable

## Decisions Made
- GhostCursor rejected (Three.js ~600KB dependency not worth decorative effect)
- GSAP cursor follower also rejected (user found it "heavy")
- Layout from Excalidraw with `flex-row-reverse` for zigzag
- Sub-grid cards use simple `auto` placement instead of `layoutMap` alternating pattern
- `max-w-[240px]` on category labels to prevent stretching in flex layout

## Files Modified
- `src/components/projects.tsx` — complete rewrite with row-based layout
- `src/lib/constants.ts` — 10 projects with `tier`, `image` fields, removed `currentProject`
- `src/lib/translations.ts` — added EN/ID descriptions for projects 0-9

## Promote to docs/
- [x] Projects section design pattern → `docs/architecture.md` ✓ promoted session-003
- [x] 10-project constants structure + tier system → `docs/architecture.md` ✓ promoted session-003
- [x] Card + spotlight pattern → `docs/architecture.md` ✓ promoted session-003

## Open Items
- Add `category` field to project objects for data-driven grouping
- Replace picsum.photos dummy images with real project screenshots
- Mobile responsiveness for row layout

## Next Session Should Start With
Polish mobile layout, add real content, or start on a different section.
