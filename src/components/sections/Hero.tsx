import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { MaskText } from "@/components/motion/MaskText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { HeroClock } from "@/components/sections/HeroClock";

/**
 * Profile minimal hero section aligned inside max-w-3xl directly below HeroBanner.
 */
export function Hero() {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="relative z-10 mx-auto -mt-12 w-full max-w-3xl scroll-mt-20 px-6 sm:-mt-14"
    >
      {/* Top Identity Row */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="flex items-end gap-4 sm:gap-5">
          <div
            aria-label="Kona Tejesh Naidu monogram"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md border border-black/10 bg-neutral-100 font-mono text-lg font-semibold tracking-tight text-neutral-900 shadow-xs dark:border-white/15 dark:bg-neutral-900 dark:text-neutral-100 sm:h-24 sm:w-24 sm:text-xl"
          >
            KT
          </div>

          <div className="space-y-1 pb-0.5">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <MaskText
                as="h1"
                immediate
                className="text-2xl font-semibold tracking-[-0.025em] text-neutral-900 dark:text-neutral-100 sm:text-3xl"
              >
                <span id="hero-heading">Kona Tejesh Naidu</span>
              </MaskText>
              <span className="text-sm font-normal text-neutral-500">
                he/him
              </span>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
              <span className="text-neutral-900 underline decoration-emerald-500/70 decoration-dashed underline-offset-4 dark:text-neutral-100">
                AI
              </span>{" "}
              &amp;{" "}
              <span className="text-neutral-900 underline decoration-sky-500/70 decoration-dashed underline-offset-4 dark:text-neutral-100">
                Software Engineer
              </span>
            </p>

            <p className="inline-flex items-center gap-1.5 text-xs text-neutral-500">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              <span>Visakhapatnam, India</span>
            </p>
          </div>
        </div>

        <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-1.5 sm:pb-1">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>Open to work</span>
          </span>
          <HeroClock />
        </div>
      </div>

      {/* Bio Copy */}
      <RevealBlock immediate delay={0.08} className="mt-8 space-y-2">
        <p className="text-[15px] font-normal leading-[1.7] text-neutral-600 dark:text-neutral-400">
          Hey, I&apos;m Tejesh.
        </p>
        <p className="text-[15px] font-normal leading-[1.7] text-neutral-600 dark:text-neutral-400">
          I engineer AI systems and cross-platform software from{" "}
          <span className="text-neutral-950 underline decoration-amber-500/70 decoration-dashed underline-offset-4 dark:text-neutral-100">
            first principles
          </span>
          .
        </p>
        <p className="text-[15px] font-normal leading-[1.7] text-neutral-600 dark:text-neutral-400">
          I care about clean architecture, fast execution, and how interfaces
          feel to use.
        </p>
        <p className="text-[15px] font-normal leading-[1.7] text-neutral-600 dark:text-neutral-400">
          My work spans on-device LLMs, computer vision pipelines, and
          full-stack apps.
        </p>
      </RevealBlock>

      {/* Action & Socials Row */}
      <RevealBlock
        immediate
        delay={0.14}
        className="mt-7 flex flex-wrap items-center gap-3"
      >
        <a
          href="mailto:ktejeshnaidu@gmail.com"
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-900 px-5 py-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-white dark:hover:text-neutral-950"
        >
          <span>Hire me</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>

        <div className="flex items-center gap-1.5">
          <a
            href="mailto:ktejeshnaidu@gmail.com"
            aria-label="Email Kona Tejesh Naidu"
            className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-black/25 hover:text-neutral-900 dark:border-white/10 dark:text-neutral-400 dark:hover:border-white/25 dark:hover:text-neutral-100"
          >
            <Mail className="size-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/ktejeshnaidu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-black/25 hover:text-neutral-900 dark:border-white/10 dark:text-neutral-400 dark:hover:border-white/25 dark:hover:text-neutral-100"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="https://github.com/TejeshNaiduKona"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-black/25 hover:text-neutral-900 dark:border-white/10 dark:text-neutral-400 dark:hover:border-white/25 dark:hover:text-neutral-100"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/10 px-3.5 text-xs font-medium text-neutral-600 transition-colors hover:border-black/25 hover:text-neutral-900 dark:border-white/10 dark:text-neutral-400 dark:hover:border-white/25 dark:hover:text-neutral-100"
          >
            <FileText className="size-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>
      </RevealBlock>
    </section>
  );
}
