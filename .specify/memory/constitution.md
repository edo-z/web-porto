<!--
  Sync Impact Report

  Version change: (template) → 1.0.0
  Modified principles: N/A (first fill)
  Added sections:
    - Core Principles (5 principles)
    - Technical Stack & Deployment
    - Development Workflow
    - Governance
  Removed sections: None
  Templates requiring updates:
    - .specify/templates/plan-template.md: ✅ no changes needed (generic Constitution Check gate)
    - .specify/templates/spec-template.md: ✅ no changes needed (generic structure)
    - .specify/templates/tasks-template.md: ✅ no changes needed (generic task format)
    - .specify/templates/commands/*.md: ⚠ not present — skipped
  Follow-up TODOs: None
-->

# web-porto Constitution

## Core Principles

### I. Component-First Architecture
Every UI element MUST be a self-contained, reusable component in `src/components/`.
Components MUST be composable, accept typed props, and avoid side effects.
No inline JSX bloat in page files — page.tsx composes sections, not markup.

### II. TypeScript Strictness
All code MUST pass TypeScript strict mode checks. Avoid `any`, `as` casts, and
non-null assertions (`!`). Define explicit interfaces/types for all props and
data structures. No implicit any.

### III. GSAP Animation Discipline
All animations MUST use GSAP via the `useGSAP` hook. Register all plugins
explicitly. Cleanup via `gsap.context()` or the `useGSAP` cleanup return.
ScrollTrigger animations MUST define `scrub`, `start`, and `end` markers.
Do not mix animation libraries — GSAP is the single source of motion.

### IV. Tailwind-Only Styling
All styling MUST use Tailwind utility classes. No CSS modules, no
styled-components, no inline `style` props (except for dynamic values like
GSAP transforms). Global styles in `globals.css` only for base resets and
animation keyframes.

### V. i18n Readiness (Bilingual)
All user-facing text MUST go through the translation dictionary in
`src/lib/translations.ts`. Hardcoded display strings in components are
prohibited. Language switching via LanguageContext with EN/ID support.
New features MUST include translations for both languages.

## Technical Stack & Deployment

- **Framework**: Next.js with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Animation**: GSAP + @gsap/react
- **Icons**: react-icons
- **Backend**: None (static-first portfolio site)
- **Database**: None
- **Local port**: 3002
- **Deployment**: Cloudflare Tunnel managed via `systemctl --user`
- The project MUST NOT introduce backend, database, or server-side state
  dependencies. This is a purely static frontend.

## Development Workflow

- Run `npm run dev` for local development
- Build with `npm run build` before staging/committing
- Lint with `npm run lint` and fix all errors
- Components live in `src/components/`
- Lib/utils live in `src/lib/`
- GSAP animations use the `useGSAP` hook with proper dependency arrays
- Heavy/lazy components MUST use `next/dynamic` for code-splitting
- i18n keys must be added to both EN and ID dictionaries

## Governance

- This constitution supersedes all ad-hoc development practices
- Amendments require documented rationale, a semver version bump, and
  explicit approval before taking effect
- All code reviews MUST verify compliance with all five principles
- Constitution version follows semver:
  - MAJOR: backward-incompatible principle removal or redefinition
  - MINOR: new principle or materially expanded guidance
  - PATCH: clarifications, wording refinements, typo fixes

**Version**: 1.0.0 | **Ratified**: 2026-06-25 | **Last Amended**: 2026-06-25
