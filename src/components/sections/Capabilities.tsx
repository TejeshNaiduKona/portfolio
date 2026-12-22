import { Badge } from "@/components/ui/Badge";
import { RevealBlock } from "@/components/motion/RevealBlock";

interface CapabilityGroup {
  index: string;
  title: string;
  description: string;
  tools: readonly string[];
}

const CAPABILITIES: readonly CapabilityGroup[] = [
  {
    index: "01",
    title: "Applied AI & Optimization",
    description:
      "Model training, ONNX export, pruning, quantization, retrieval-augmented generation, and agent evaluation.",
    tools: [
      "PyTorch",
      "Hugging Face",
      "ONNX",
      "Quantization",
      "RAG",
      "Agent Eval",
    ],
  },
  {
    index: "02",
    title: "On-Device & Mobile Engineering",
    description:
      "Local, low-latency model execution and responsive cross-platform mobile apps.",
    tools: ["Flutter", "Dart", "Ollama", "LiteRT-LM", "flutter_gemma"],
  },
  {
    index: "03",
    title: "Systems & Full-Stack Software",
    description:
      "First-principles data structures, resilient backend APIs, and cloud-ready web interfaces.",
    tools: ["Python", "TypeScript", "Next.js", "DSA", "AWS"],
  },
] as const;

/**
 * Technical stack and capabilities section aligned to max-w-3xl.
 */
export function Capabilities() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto mt-16 w-full max-w-3xl scroll-mt-20 px-5 sm:px-6"
    >
      <h2
        id="stack-heading"
        className="mb-6 text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
      >
        Stack &amp; Capabilities
      </h2>

      <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
        {CAPABILITIES.map((group, index) => (
          <RevealBlock key={group.index} delay={index * 0.06}>
            <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:gap-6">
              <div className="space-y-1 sm:col-span-5">
                <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                  {group.index}
                </span>
                <h3 className="text-base font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
                  {group.title}
                </h3>
              </div>

              <div className="space-y-3 sm:col-span-7">
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {group.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {group.tools.map((tool) => (
                    <Badge key={tool} variant="outline">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}
