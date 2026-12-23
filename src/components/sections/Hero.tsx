import Image from "next/image";
import { MapPin } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";
import { IstClock } from "@/components/ui/IstClock";
import { HeroActions } from "@/components/ui/HeroActions";

/**
 * Profile minimal hero section aligned inside max-w-3xl directly below HeroBanner.
 */
export function Hero() {
  return (
    <div
      aria-labelledby="hero-heading"
      className="relative z-10 mx-auto -mt-10 w-full max-w-3xl px-5 sm:-mt-14 sm:px-6"
    >
      {/* Top Identity Row */}
      <BlurFade delay={0.18}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-5">
          <div className="flex items-center gap-4">
            <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-md border border-black/10 bg-neutral-100 shadow-xs dark:border-white/15 dark:bg-neutral-900 sm:h-24 sm:w-24">
              <Image
                src="/avatar.jpg"
                alt="Kona Tejesh Naidu"
                fill
                priority
                sizes="(max-width: 640px) 76px, 96px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-nowrap items-center gap-2 sm:gap-2.5">
                <h1
                  id="hero-heading"
                  className="whitespace-nowrap text-[21px] font-medium leading-none tracking-[-0.025em] text-neutral-950 dark:text-neutral-50 sm:text-[34px]"
                >
                  Kona Tejesh Naidu
                </h1>
                <span className="shrink-0 whitespace-nowrap text-xs leading-none text-neutral-500 dark:text-neutral-400 sm:text-[15px]">
                  he/him
                </span>
              </div>

              <p className="text-[15px] text-neutral-600 dark:text-neutral-400 sm:text-[17px]">
                <span className="text-neutral-900 underline decoration-emerald-500/70 decoration-dashed underline-offset-4 dark:text-neutral-100">
                  AI
                </span>{" "}
                &amp;{" "}
                <span className="text-neutral-900 underline decoration-sky-500/70 decoration-dashed underline-offset-4 dark:text-neutral-100">
                  Software Engineer
                </span>
              </p>

              <p className="inline-flex items-center gap-1.5 text-[14px] text-neutral-500 sm:text-[15px]">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Visakhapatnam, India</span>
              </p>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-1.5 sm:pb-1">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Open to work</span>
            </span>
            <IstClock variant="seconds" />
          </div>
        </div>
      </BlurFade>

      {/* Bio Copy */}
      <BlurFade delay={0.32} className="mt-8 space-y-2.5">
        <p className="text-[15px] font-normal leading-[1.75] text-neutral-700 dark:text-neutral-300 sm:text-[16.5px]">
          Hey, I&apos;m Tejesh.
        </p>
        <p className="text-[15px] font-normal leading-[1.75] text-neutral-700 dark:text-neutral-300 sm:text-[16.5px]">
          I engineer AI systems and cross-platform software from{" "}
          <span className="text-neutral-950 underline decoration-amber-500/70 decoration-dashed underline-offset-4 dark:text-neutral-100">
            first principles
          </span>
          .
        </p>
        <p className="text-[15px] font-normal leading-[1.75] text-neutral-700 dark:text-neutral-300 sm:text-[16.5px]">
          I care about clean architecture, fast execution, and how interfaces
          feel to use.
        </p>
        <p className="text-[15px] font-normal leading-[1.75] text-neutral-700 dark:text-neutral-300 sm:text-[16.5px]">
          My work spans on-device LLMs, computer vision pipelines, and
          full-stack apps.
        </p>
      </BlurFade>

      {/* Action & Socials Row */}
      <BlurFade delay={0.46} className="mt-7">
        <HeroActions />
      </BlurFade>
    </div>
  );
}
