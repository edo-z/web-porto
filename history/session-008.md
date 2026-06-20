# Session 008 — SEO, Deployment, Performance Optimization

## Objective
Improve Google searchability and deploy via systemd.

## Completed
- Fixed `react-icons/fa` wildcard import (named imports + iconMap)
- Fixed GSAP "target not found" (heading out of panelsRef)
- Deleted 5 dead components (~1.8k lines): MagicBento, Aurora, Silk, CountUp, pre-footer
- Lazy-loaded WebGL components via next/dynamic: Iridescence, LightRays, LogoLoop
- useMemo for dockItems in header.tsx
- Pre-computed Maps + hoisted menuItems in projects.tsx
- Hoisted currentYear in footer.tsx
- Inverted experience blur logic (stacked cards blur, not incoming)
- sitemap.ts + robots.ts created
- JSON-LD structured data (Person + WebSite schema) injected
- OG image via opengraph-image.tsx (dynamic 1200×630)
- Twitter Card metadata added
- Dynamic html.lang via useEffect in LanguageContext
- Security headers (nosniff, DENY, Referrer-Policy) in next.config.ts
- metadataBase set in layout metadata
- NODE_ENV=production added to systemd service
- systemd service enabled (auto-start) and active (running)

## Not Completed
- None

## Decisions Made
- OG image via next/og ImageResponse (no image file needed)
- JSON-LD inline in layout (no separate component needed)
- Security headers minimal (Cloudflare handles rest)
- systemd user mode (matches cloudflared, no extra deps)

## Promote to docs/
- [x] SEO setup (sitemap, robots, OG, JSON-LD) → docs/architecture.md ✓ promoted session-008
- [x] Security headers → docs/architecture.md ✓ promoted session-008
- [x] Deployment systemd config → docs/architecture.md ✓ promoted session-008
- [x] Dead component removal + lazy loading → docs/architecture.md ✓ promoted session-008
- [x] Blur inversion → docs/architecture.md ✓ promoted session-008

## Next Session Should Start With
Run `npm run dev` for preview, or pick any remaining polish item.
