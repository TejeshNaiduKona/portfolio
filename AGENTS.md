# Portfolio Engineering Contract

## Project Goal
Build a minimal, high-craft personal engineering portfolio inspired by Swiss editorial design: restrained monochrome palette, crisp typography, 60fps damped scrolling, and 3–4 curated case studies.

## Locked Tech Stack
- **Framework:** Next.js (App Router, TypeScript strict mode)
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` in `src/app/globals.css`)
- **Smooth Scroll:** `lenis` via `ReactLenis` from `lenis/react`
- **Animation:** `motion` imported strictly from `motion/react` (do NOT import `framer-motion`)
- **Icons:** `lucide-react`
- **Fonts:** `Geist` and `Geist_Mono` via `next/font/google`

## Do NOT Install or Add
- Do NOT install GSAP, Three.js, React Three Fiber, shadcn/ui, Chakra, MUI, or extra CSS frameworks unless explicitly asked.
- Do NOT use external CDN font links or unoptimized `.gif` assets.
- Do NOT create mock backend APIs, databases, or bloated multi-page routes beyond `/` and `/work/[slug]`.

## Directory Boundaries
- `src/app/` — Route layouts, `page.tsx`, `globals.css`, and statically generated `work/[slug]/page.tsx`.
- `src/components/layout/` — `Header.tsx`, `Footer.tsx`.
- `src/components/sections/` — `Hero.tsx`, `SelectedWork.tsx`, `Capabilities.tsx`.
- `src/components/motion/` — Reusable `"use client"` animation wrappers (`SmoothScroll.tsx`, `MaskText.tsx`, `MagneticButton.tsx`, `RevealBlock.tsx`).
- `src/components/ui/` — Pure presentational primitives (`Badge.tsx`, `Divider.tsx`, `ProjectCard.tsx`).
- `src/data/projects.ts` — Typed project catalog and case study content.
- `src/lib/motion.ts` — Shared cubic-bezier curves, durations, and variants.

## Architecture Rules
1. Keep components as **React Server Components by default**. Isolate `"use client"` strictly to `src/components/motion/*` and genuinely interactive leaves (e.g., live clock in `Header.tsx`).
2. Never hardcode project copy directly inside section components; read from `src/data/projects.ts`.
3. Never hardcode arbitrary hex colors or ad-hoc easing curves inside JSX—reference CSS theme variables or `src/lib/motion.ts`.
4. Always preserve strict TypeScript types (no `any`).

## Agent Execution Loop
Before finishing any task:
1. State which files you are creating or modifying.
2. Make minimal, surgical edits—do not rewrite unrelated files.
3. Run `npx tsc --noEmit`, `npm run lint`, and check `npm run build` before reporting completion.
4. Note any missing assets (e.g., `.webp` screenshots or `.mp4` demos) with exact expected filenames under `public/media/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
