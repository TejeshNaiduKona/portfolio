import { BlurFade } from "@/components/motion/BlurFade";
import { AtmosphericGlow } from "@/components/ui/AtmosphericGlow";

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
        <AtmosphericGlow position="top" />
      </div>
    </BlurFade>
  );
}
