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
- Component library: shadcn/ui + react-bits (MagicBento, Dock, Aurora, TiltedCard, LogoLoop, LightRays)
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
    ├── Aurora.tsx     # WebGL animated aurora background
    ├── Dock.tsx       # macOS-style dock nav (glass effect)
    ├── TiltedCard.tsx # 3D tilt image card
    ├── LogoLoop.tsx   # Infinite scroll logo carousel
    ├── LightRays.tsx  # WebGL volumetric light rays
    ├── MagicBento.tsx # Interactive bento grid with particles/tilt/border glow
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
