# Workflow: Pre-Ship Minimal Portfolio Audit

Perform a thorough audit of the codebase without refactoring unnecessarily. Report findings grouped by **Critical**, **Visual Polish**, and **Performance**.

1. **Architecture & Leaks:** Check for unnecessary `"use client"` directives, legacy `framer-motion` imports, or duplicate `ReactLenis` wrappers.
2. **Motion & Accessibility:**
   - Confirm `<MotionConfig reducedMotion="user">` wraps the app.
   - Verify no scroll animations touch layout properties (`width`, `height`, `top`, `left`).
   - Confirm keyboard tab focus states are visible on every link and button.
   - Check contrast ratios on `#737373` / `text-neutral-500` muted labels against `#FAFAFA` and `#0A0A0A`.
3. **Typography & Responsive Discipline:**
   - Confirm `tabular-nums` is applied to clocks, years, and indices.
   - Check all grid classes and `clamp()` sizes for overflow risk at `375px`, `768px`, and `1440px`.
4. **Media & Metadata:**
   - Verify Open Graph metadata, `<title>`, favicon, and `next/image` `sizes` props are present.
   - Flag any GIFs, oversized images, or unreferenced assets in `public/media/`.
5. **Checks:** Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`. Report pass/fail status verbatim.