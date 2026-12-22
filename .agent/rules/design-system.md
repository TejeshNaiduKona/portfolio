# Visual Design System Rules (Banner + Profile Minimal Style)

## Container & Rhythm
- Primary content width: `max-w-3xl mx-auto px-6` (approx. `768px`) so the navbar, profile hero, and projects align along one clean vertical axis.
- Keep generous whitespace between the hero actions and the `Projects` section (`mt-16`).

## Dual Theme Palette (`next-themes` + Tailwind CSS v4)
Include `@custom-variant dark (&:where(.dark, .dark *));` right below `@import "tailwindcss";` in `src/app/globals.css`.

- **Page Surface:** `#FFFFFF` (light) / `#0A0A0A` (dark)
- **Primary Ink:** `#171717` (`text-neutral-900`) / `#F5F5F5` (`dark:text-neutral-100`)
- **Secondary / Bio Ink:** `#525252` (`text-neutral-600`) / `#A3A3A3` (`dark:text-neutral-400`)
- **Muted Metadata (pronouns, location, counter):** `#737373` (`text-neutral-500`)
- **Status Accent:** Emerald dot (`bg-emerald-500`) for `Open to work`
- **Navbar Glass:** `bg-white/60 dark:bg-[#0A0A0A]/60 backdrop-blur-md border-b border-black/5 dark:border-white/10`

## Atmospheric Grainy Banner
- Height: `h-44 sm:h-52 w-full relative overflow-hidden`.
- Render a layered cobalt/indigo diagonal wave gradient combined with a fine SVG fractalNoise grain overlay (or lightweight canvas noise texture)—zero heavy WebGL/Three.js dependencies.
- Apply a bottom vertical mask gradient so the banner dissolves smoothly into `#FFFFFF` (light) and `#0A0A0A` (dark) with no visible seam.
- Light mode uses frosted sky/cobalt tones on white; dark mode shifts to deep obsidian/midnight indigo.

## Typography
- Pair `Inter` (`--font-inter` mapped to `--font-sans`, weights `400`, `500`, `600`) for headings/body with `Geist_Mono` (`--font-geist-mono`) for the `Ctrl K` keycap badge, live counter/clock, and tech tags, `Newsreader` (`--font-serif-display`, italic `400`/`500`) for the brand wordmark, and `Caveat` (`--font-caveat`) for the scroll-rail label.
- Keep heading and body weights restrained (`400`, `500`, `600`) rather than heavy `700`/`font-bold`.
- Apply `tabular-nums` strictly to any live-updating numbers so text never jitters.