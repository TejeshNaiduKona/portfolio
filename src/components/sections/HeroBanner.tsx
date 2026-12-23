import { BlurFade } from "@/components/motion/BlurFade";

/**
 * Atmospheric indigo-cobalt diagonal banner with crisp SVG fractalNoise dither
 * texture and seamless bottom dissolve into the page surface.
 */
export function HeroBanner() {
  return (
    <BlurFade delay={0.05}>
      <div
        aria-hidden="true"
        className="relative h-48 w-full overflow-hidden sm:h-56"
      >
        {/* Light mode high-contrast frosted indigo-cobalt wave */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage: [
              "radial-gradient(68% 95% at 15% 15%, rgba(79, 70, 229, 0.36), transparent 68%)",
              "radial-gradient(60% 90% at 80% 18%, rgba(37, 99, 235, 0.32), transparent 66%)",
              "linear-gradient(128deg, rgba(67, 56, 202, 0.24) 0%, rgba(99, 102, 241, 0.14) 48%, rgba(255, 255, 255, 0) 100%)",
            ].join(", "),
          }}
        />

        {/* Dark mode deep midnight cobalt-indigo wave */}
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            backgroundImage: [
              "radial-gradient(68% 95% at 15% 15%, rgba(79, 70, 229, 0.48), transparent 70%)",
              "radial-gradient(60% 90% at 80% 18%, rgba(37, 99, 235, 0.38), transparent 66%)",
              "linear-gradient(128deg, rgba(49, 46, 129, 0.44) 0%, rgba(30, 58, 138, 0.24) 50%, rgba(10, 10, 10, 0) 100%)",
            ].join(", "),
          }}
        />

        {/* Crisp fine-grain SVG fractalNoise dither overlay */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.34] mix-blend-soft-light dark:opacity-[0.42] dark:mix-blend-overlay"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="hero-banner-dither">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.75" intercept="-0.35" />
              <feFuncG type="linear" slope="1.75" intercept="-0.35" />
              <feFuncB type="linear" slope="1.75" intercept="-0.35" />
            </feComponentTransfer>
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-banner-dither)" />
        </svg>

        {/* Bottom fade-out mask into page surface */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-white/75 to-white dark:via-[#0A0A0A]/75 dark:to-[#0A0A0A]" />
      </div>
    </BlurFade>
  );
}
