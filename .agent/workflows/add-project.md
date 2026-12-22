# Workflow: Add Curated Case Study

Use this workflow when adding or updating a project in `src/data/projects.ts`.

1. **Keep curation tight:** Remind me if the featured array exceeds 4 projects (flagship minimal portfolios perform best with 3–4 deep case studies).
2. **Populate typed schema fields:**
   - `slug` (URL-safe lowercase string)
   - `index` (`"01"`, `"02"`, `"03"`, `"04"`)
   - `title`, `tagline` (one crisp sentence), `year`, `role`
   - `stack` (max 4–5 core tags, e.g., `Python`, `PyTorch`, `Flutter`)
   - `coverMedia` (`{ type: "image" | "video", src: "/media/...", alt: string }`)
   - `links` (`{ github?: string, live?: string }`)
   - `caseStudy`: `problem`, `approach`, `architectureNote`, `challenges` (2–3 concrete engineering trade-offs), `outcome`
3. **Wire static routing:** Confirm `src/app/work/[slug]/page.tsx` exports `generateStaticParams()` covering the new slug and properly links to the next project in cyclic order.
4. **Verify assets & build:** Check that referenced `/media/...` files exist in `public/media/` (or provide clean monochrome aspect-ratio placeholders with a checklist of missing files). Run `npm run build` to confirm static generation succeeds.