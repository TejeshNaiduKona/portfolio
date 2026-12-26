import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";

const DAWN_ANIMATION_CSS = `
:where(svg[data-wf-id="bauhaus/dawn"]):focus{outline:none}
[data-wf-id="bauhaus/dawn"] [data-part]{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
  [data-wf-id="bauhaus/dawn"][data-wf-motion="auto"] [data-part="actor"]{animation:bauhaus-dawn-actor 5.3s cubic-bezier(.35,0,.24,1) infinite}
  [data-wf-id="bauhaus/dawn"][data-wf-motion="auto"] [data-part="eyes"]{animation:bauhaus-dawn-eyes 5.3s cubic-bezier(.35,0,.24,1) infinite}
  [data-wf-id="bauhaus/dawn"][data-wf-motion="auto"] [data-part="gaze"]{animation:bauhaus-dawn-gaze 5.3s cubic-bezier(.35,0,.24,1) infinite}
  @keyframes bauhaus-dawn-actor{0%,100%,19%,51%{transform:none}27%{transform:translateY(6px) scale(1.03,.82)}36%{transform:translateY(-6px) scale(.95,1.09)}43%{transform:translateY(1px) scale(1.01,.96)}}
  @keyframes bauhaus-dawn-eyes{0%,24%,29%,100%{transform:none}26%{transform:scaleY(.055)}}
  @keyframes bauhaus-dawn-gaze{0%,100%,32%,82%{transform:none}38%,76%{transform:translate(5px,-2px)}}
}
`;

/**
 * Editorial home CTA section with peeking Dawn mascot pill linking to `/contact`.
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
            className="group relative mt-3 inline-flex flex-col items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
          >
            {/* Peeking Dawn mascot sitting behind the top edge of the pill */}
            <svg
              viewBox="0 0 100 100"
              width="56"
              height="56"
              fill="none"
              aria-hidden="true"
              data-wf-id="bauhaus/dawn"
              data-wf-pack="bauhaus"
              data-wf-motion="auto"
              data-wf-shape="auto"
              className="pointer-events-none relative z-0 -mb-[14px] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:group-hover:translate-y-0"
            >
              <style>{DAWN_ANIMATION_CSS}</style>
              <g transform="translate(2 1.25) scale(0.96)" fill="#FF641B">
                <g data-part="face">
                  <g data-part="actor">
                    <use
                      href="#bauhaus-dawn-shape"
                      x="0.4"
                      y="1.15"
                      fill="#C93420"
                      stroke="#C93420"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    <g id="bauhaus-dawn-shape">
                      <path
                        d="M27.5 71.1 6 62.5 7.9 56.4 30 64.6 4.6 45 9 38.6 34.3 59.2 13.4 29.7 19.9 24.7 40 55.3 27.4 17.2 35.7 14.1 46.7 53.2 46 13.1 54.8 12.7 53.6 53.3 64.7 15.8 73.1 17.9 60.2 55.4 79.4 27.1 86.2 31.3 65.9 59.4 89.6 40.8 94.5 46.3 70.1 64.8 91.9 57.1 94.6 62.9Z M6 78C6 38 94 35 94 78L94 81H6Z"
                        fillRule="nonzero"
                      />
                    </g>
                    <g data-part="eyes">
                      <ellipse cx="30" cy="66" rx="5.6" ry="9" fill="#FFFFFF" />
                      <ellipse cx="43" cy="65" rx="6" ry="9.5" fill="#FFFFFF" />
                      <g data-part="gaze">
                        <ellipse
                          cx="27.4"
                          cy="67"
                          rx="3"
                          ry="6.7"
                          fill="#18161B"
                        />
                        <ellipse
                          cx="40.4"
                          cy="66"
                          rx="3.1"
                          ry="7"
                          fill="#18161B"
                        />
                      </g>
                    </g>
                  </g>
                </g>
              </g>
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
