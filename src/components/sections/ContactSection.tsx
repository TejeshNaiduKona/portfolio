import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";

/**
 * Editorial home CTA section with peeking crab mascot pill linking to `/contact`.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 pb-0 pt-3 sm:px-6 sm:pt-4"
    >
      <BlurFade inView delay={0.12}>
        <div className="border-b border-dashed border-neutral-200 pb-3 dark:border-neutral-800">
          <h2
            id="contact-heading"
            className="font-serif-display text-[28px] font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-[34px]"
          >
            Let&apos;s connect
          </h2>
        </div>

        <div className="flex flex-col items-center pb-3 pt-5 text-center sm:pb-4 sm:pt-6">
          <p className="max-w-[44ch] text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-[16px]">
            Hiring an AI or software engineer? I&apos;d love to hear what your
            team is building.
          </p>

          <Link
            href="/contact"
            className="group relative mt-5 inline-flex flex-col items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
          >
            {/* Peeking crab mascot gripping the top edge of the pill */}
            <svg
              width="46"
              height="24"
              viewBox="0 0 46 24"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none relative z-0 -mb-[7px] text-[#E05D44] transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
            >
              {/* Left claw */}
              <path
                d="M9 12C6 8 7 3.5 11 3.5c2 0 3 1.8 2.4 3.5-1.4-.4-2.5.4-2.5 1.8 0 1 .7 2 1.8 2.4"
                fill="currentColor"
              />
              {/* Right claw */}
              <path
                d="M37 12c3-4 2-8.5-2-8.5-2 0-3 1.8-2.4 3.5 1.4-.4 2.5.4 2.5 1.8 0 1-.7 2-1.8 2.4"
                fill="currentColor"
              />
              {/* Eye stalks */}
              <path
                d="M18 11V7M28 11V7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Shell dome */}
              <path
                d="M11 20c0-6.2 5.4-11 12-11s12 4.8 12 11H11z"
                fill="currentColor"
              />
              {/* Eyes */}
              <circle cx="18" cy="6.5" r="2.2" fill="#FFFFFF" />
              <circle cx="28" cy="6.5" r="2.2" fill="#FFFFFF" />
              <circle cx="18.2" cy="6.5" r="1.1" fill="#0A0A0A" />
              <circle cx="28.2" cy="6.5" r="1.1" fill="#0A0A0A" />
              {/* Gripping front legs */}
              <circle cx="13" cy="20.5" r="2.2" fill="currentColor" />
              <circle cx="33" cy="20.5" r="2.2" fill="currentColor" />
            </svg>

            <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-opacity duration-200 group-hover:opacity-90 dark:bg-[#F5F4F0] dark:text-neutral-950">
              <span>Let&apos;s connect</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </BlurFade>
    </section>
  );
}
