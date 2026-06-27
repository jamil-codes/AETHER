<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Repository Guidelines

## Project Structure & Module Organization

This is a **Next.js 16 (App Router)** project with TypeScript throughout. All custom styling uses CSS Modules — no Tailwind.

```
src/
├── app/              # App Router pages (server components by default)
│   ├── layout.tsx    # Root layout (fonts, theme script, metadata)
│   ├── page.tsx      # Home page
│   ├── work/         # Work index + dynamic [slug] pages
│   ├── services/     # Services page
│   ├── about/        # About page
│   ├── insights/     # Insights index + dynamic [slug] pages
│   ├── pricing/      # Pricing page
│   ├── contact/      # Contact page (has client-side form)
│   └── legal/        # Privacy + Terms pages
├── components/       # Shared components
│   ├── three/        # React Three Fiber 3D components
│   ├── navbar.tsx    # Navigation (client component)
│   ├── footer.tsx    # Footer
│   ├── scroll-reveal.tsx  # IntersectionObserver animations
│   ├── tilt-card.tsx      # 3D tilt hover effect
│   ├── magnetic.tsx       # Magnetic cursor effect
│   └── glow-orb.tsx       # Cursor-following glow
└── lib/
    └── data.ts       # All content data (case studies, team, etc.)
```

## Build, Test, and Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Production build (compiles + prerenders all pages) |
| `npm run start` | Serve the production build |
| `npx tsc --noEmit` | Type-check without emitting files |

## Coding Style & Naming Conventions

- **Language**: TypeScript (strict mode enabled in `tsconfig.json`)
- **Styling**: CSS Modules only (`.module.css` files). No Tailwind, no styled-jsx.
- **Client components**: Use `"use client"` directive only where interactivity requires it (forms, animations, scroll effects). Keep everything else as server components.
- **Naming**: PascalCase for components, camelCase for utilities, kebab-case for CSS class names within modules.
- **Fonts**: Loaded via `next/font` in `layout.tsx` — Syne (display), Inter (body), JetBrains Mono (mono).
- **Colors**: All colors are CSS custom properties in `globals.css` under `:root` (dark) and `[data-theme="light"]`.

## Testing Guidelines

- No test framework is currently configured. When adding tests, use **Vitest** with **React Testing Library**.
- Name test files `*.test.ts` or `*.test.tsx` alongside the code they test.
- Aim for coverage of interactive client components (forms, animations) and data transformations.

## Commit & Pull Request Guidelines

- Follow conventional commits: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`.
- Keep commits atomic — one logical change per commit.
- PRs should include:
  - A clear description of what changed and why
  - Screenshots for visual changes
  - Confirmation that `npm run build` passes with zero errors
- Ensure no hydration errors — always use `useEffect` for browser-only APIs (`window`, `localStorage`, `IntersectionObserver`).

## Architecture Overview

- **Data layer**: All content lives in `src/lib/data.ts` as typed exports. Add new case studies, team members, or articles there.
- **Theme system**: Dark/light mode via `data-theme` attribute on `<html>`, set by an inline script in `<head>` before hydration. User preference stored in `localStorage` key `aether-theme`.
- **Animations**: CSS `@keyframes` + `animation-delay` classes (`.d0`–`.d7`) for entrance effects. `ScrollReveal` component for scroll-triggered reveals. All respect `prefers-reduced-motion`.
- **3D**: React Three Fiber components in `src/components/three/`. Use `drei` helpers (`Float`, `MeshDistortMaterial`, `Stars`, `Sparkles`). Keep `dpr` capped at 1.5 for mobile performance.
