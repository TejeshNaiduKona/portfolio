import { RevealBlock } from "@/components/motion/RevealBlock";

interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
}

const EDUCATION: readonly EducationItem[] = [
  {
    institution: "Raghu Engineering College",
    degree: "B.Tech in Data Science",
    period: "Aug 2023 — Apr 2026",
    location: "Visakhapatnam",
    score: "CGPA 8.40",
  },
  {
    institution: "Dr. B.R.A.G.M.R Polytechnic",
    degree: "Diploma in Computer Engineering",
    period: "Dec 2020 — Mar 2023",
    location: "Rajahmundry",
    score: "CGPA 8.28",
  },
] as const;

/**
 * Minimal education timeline aligned to max-w-3xl.
 */
export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto mt-16 w-full max-w-3xl scroll-mt-20 px-5 sm:px-6"
    >
      <h2
        id="education-heading"
        className="mb-6 text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
      >
        Education
      </h2>

      <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
        {EDUCATION.map((entry, index) => (
          <RevealBlock key={entry.institution} delay={index * 0.06}>
            <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline">
              <div className="space-y-0.5">
                <h3 className="text-base font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
                  {entry.institution}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {entry.degree} · {entry.location}
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-neutral-500 tabular-nums sm:flex-col sm:items-end sm:gap-0.5">
                <span>{entry.period}</span>
                <span>{entry.score}</span>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}
