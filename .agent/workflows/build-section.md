# Workflow: Build Portfolio Section

When asked to build or refactor a section (`Header`, `Hero`, `SelectedWork`, `Capabilities`, `Footer`, or `CaseStudy`):

1. **Inspect existing primitives first:** Check `src/lib/motion.ts`, `src/components/motion/*`, and `src/components/ui/*`. Reuse existing wrappers (`MaskText`, `Divider`, `Badge`, `MagneticButton`) instead of duplicating animation code.
2. **Plan the grid & motion contract:** Briefly list:
   - Desktop 12-column spans and mobile stacking order
   - Which elements stay Server Components vs `"use client"`
   - Exact animation trigger (mount reveal, `whileInView`, or hover micro-interaction)
3. **Implement cleanly:**
   - Follow `.agent/rules/design-system.md` and `.agent/rules/motion-and-perf.md`.
   - Use semantic HTML (`<header>`, `<main>`, `<section id="...">`, `<article>`, `<footer>`, proper heading hierarchy with one `<h1>` per page).
   - Add accessible labels (`aria-label`, `focus-visible` outlines, keyboard navigation).
4. **Verify:** Run `npx tsc --noEmit` and `npm run lint`. Fix any warnings or unused imports before finishing.