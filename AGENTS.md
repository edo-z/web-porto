<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — web-porto

Personal portfolio website showcasing skills, projects, and experience.

## Commands
- `npm run dev` — dev server (port 3002)
- `npm run build` — production build
- `npm run start` — production server (port 3002)

## Tech Stack
- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Animation: GSAP + @gsap/react (ScrollTrigger, Timeline, SplitText)
- Icons: react-icons (Font Awesome)
- Package manager: npm
- Backend: none
- Database: none

## Deployment
- URL: https://its.aldozeno.my.id
- Local port: 3002
- Tunnel: Cloudflare Tunnel (auto-registered in config.yml)
- Production: `npm run build && npm run start`

## Project Structure
src/
├── app/
│   ├── globals.css    # Global styles + Tailwind + animations
│   ├── layout.tsx     # Root layout with Fraunces + Outfit fonts
│   └── page.tsx       # Home page (composes all sections)
├── components/
│   ├── header.tsx     # Bottom Dock navigation (client)
│   ├── hero.tsx       # Full-viewport hero + Aurora background
│   ├── about.tsx      # About bio + TiltedCard photo + LightRays bg + LogoLoop skills
│   ├── HorizontalScroll.tsx # 3-panel horizontal scroll (MagicBento + skills + achievements)
│   ├── projects.tsx   # Project cards grid
│   ├── experience.tsx # Timeline layout
│   ├── contact.tsx    # Contact CTA + social links
│   └── footer.tsx     # Copyright footer
├── lib/
│   ├── constants.ts   # All portfolio data (skills, projects, etc.)
│   └── translations.ts # EN/ID i18n dictionary
└── shadcn components:
    ├── Dock.tsx       # macOS-style dock nav (glass effect)
    ├── TiltedCard.tsx # 3D tilt image card
    ├── LogoLoop.tsx   # Infinite scroll logo carousel
    ├── LightRays.tsx  # WebGL volumetric light rays
    └── GlassSurface.tsx # SVG-based glassmorphism (available)

## Conventions
- Use App Router (`app/` directory)
- Place components in `src/components/`
- Place lib/utils in `src/lib/`
- Use Tailwind CSS for all styling
- Use TypeScript strict mode

## Mandatory Pre-Code Checklist
BEFORE writing any code, the agent MUST:
1. Load `state-detection` skill and announce the current phase
2. Declare blast radius (which files will/won't be touched)
3. Run `goldilocks` skill to calibrate response size
4. Load `anti-redesign` skill before touching existing files

## Current State
- Phase: DONE (initial project build complete)
- 6 prior sessions documented (session-001 through session-006)
- All sections implemented: Hero, About, HorizontalScroll, Projects, Experience, Contact, Footer, Header
- i18n (EN/ID) via LanguageContext
- GSAP animations throughout (ScrollTrigger, SplitText, timeline)
- shadcn/react-bits components: Aurora, Dock, TiltedCard, LogoLoop, LightRays, MagicBento, Iridescence, Silk
- Hosted at https://its.aldozeno.my.id via Cloudflare Tunnel
- Dead components removed (MagicBento, Aurora, Silk, CountUp, pre-footer — ~1.8k lines)
- Heavy components lazy-loaded via `next/dynamic`: Iridescence (hero + footer), LightRays + LogoLoop (about)
- Next: pick a feature, bugfix, or preview with `npm run dev`

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
<!-- SPECKIT END -->
