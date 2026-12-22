/**
 * Atmospheric indigo-cobalt diagonal banner with SVG fractalNoise grain
 * and seamless bottom dissolve into the page surface.
 */
export function HeroBanner() {
  return (
    <div
      aria-hidden="true"
      className="relative h-48 w-full overflow-hidden sm:h-56"
    >
      {/* Light mode frosted indigo-cobalt atmosphere */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage: [
            "radial-gradient(65% 90% at 18% 12%, rgba(99, 102, 241, 0.24), transparent 70%)",
            "radial-gradient(55% 85% at 78% 18%, rgba(56, 189, 248, 0.22), transparent 68%)",
            "linear-gradient(125deg, rgba(79, 70, 229, 0.14) 0%, rgba(129, 140, 248, 0.08) 45%, rgba(255, 255, 255, 0) 100%)",
          ].join(", "),
        }}
      />

      {/* Dark mode midnight indigo-cobalt atmosphere */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage: [
            "radial-gradient(65% 90% at 18% 12%, rgba(79, 70, 229, 0.34), transparent 72%)",
            "radial-gradient(55% 85% at 78% 18%, rgba(37, 99, 235, 0.26), transparent 68%)",
            "linear-gradient(125deg, rgba(49, 46, 129, 0.32) 0%, rgba(30, 27, 75, 0.16) 48%, rgba(10, 10, 10, 0) 100%)",
          ].join(", "),
        }}
      />

      {/* Fine fractalNoise grain overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22] mix-blend-overlay dark:opacity-[0.3]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="hero-banner-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-banner-grain)" />
      </svg>

      {/* Bottom fade-out mask into page surface */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-white/75 to-white dark:via-[#0A0A0A]/75 dark:to-[#0A0A0A]" />
    </div>
  );
}
