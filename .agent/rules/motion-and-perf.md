# Motion & Performance Rules

## Motion Identity
- Use one unified easing curve exported from `src/lib/motion.ts`:
  - `export const EASE_SWISS = [0.22, 1, 0.36, 1] as const;`
  - `export const DURATION_BASE = 0.7;`
- Keep motion quiet and physical—decelerating, never bouncy or cartoonish.

## Compositor & Smooth Scroll Rules
1. Animate **only** GPU-composited properties: `transform` (`x`, `y`, `scale`), `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, `margin`, or `filter: blur()` on scroll.
2. Scroll reveals must use `viewport={{ once: true, amount: "some" }}` or `viewport={{ once: true, margin: "-10%" }}` so tall sections never get stuck invisible on short viewports.
3. Wrap the app root in `<MotionConfig reducedMotion="user">` from `motion/react`.
4. Keep `ReactLenis` mounted once in `SmoothScroll.tsx` inside `src/app/layout.tsx` (`root`, `lerp: 0.08`, `duration: 1.2`, `smoothWheel: true`). Include scroll-to-top via `useLenis()` instead of raw `window.scrollTo`.
5. On project preview hovers, apply `scale-[1.03]` strictly to the inner media element inside an `overflow-hidden` container with a fixed aspect ratio (`aspect-[16/10]`).

## Media & Loading Budget
- Use `next/image` with explicit `sizes` attributes and `priority` only on above-the-fold media.
- For video demos, use short, muted, looping `.mp4`/`.webm` (`autoPlay loop muted playsInline preload="metadata"`), never GIFs.
- Give every image and video frame a fixed aspect ratio container to keep CLS near 0.
- Keep `"use client"` boundaries as low in the component tree as possible so static content renders server-side.