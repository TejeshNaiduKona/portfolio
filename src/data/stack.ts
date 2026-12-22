export const STACK_CATEGORIES = [
  "All",
  "Languages",
  "AI & ML",
  "Mobile",
  "Web & Backend",
  "Cloud & Tools",
] as const;

export type StackCategory = (typeof STACK_CATEGORIES)[number];

export type TechIconKey =
  | "python"
  | "typescript"
  | "dart"
  | "javascript"
  | "sql"
  | "pytorch"
  | "huggingface"
  | "onnx"
  | "litert"
  | "ollama"
  | "agents"
  | "opencv"
  | "flutter"
  | "gemma"
  | "nextjs"
  | "react"
  | "tailwind"
  | "fastapi"
  | "nodejs"
  | "aws"
  | "docker"
  | "git"
  | "vercel";

export interface TechItem {
  name: string;
  category: Exclude<StackCategory, "All">;
  iconKey: TechIconKey;
  primary?: boolean;
}

export const TECH_STACK: readonly TechItem[] = [
  // Languages
  { name: "Python", category: "Languages", iconKey: "python", primary: true },
  { name: "TypeScript", category: "Languages", iconKey: "typescript" },
  { name: "Dart", category: "Languages", iconKey: "dart" },
  { name: "JavaScript", category: "Languages", iconKey: "javascript" },
  { name: "SQL", category: "Languages", iconKey: "sql" },

  // AI & ML
  { name: "PyTorch", category: "AI & ML", iconKey: "pytorch", primary: true },
  { name: "Hugging Face", category: "AI & ML", iconKey: "huggingface" },
  { name: "ONNX", category: "AI & ML", iconKey: "onnx" },
  { name: "LiteRT-LM", category: "AI & ML", iconKey: "litert" },
  { name: "Ollama", category: "AI & ML", iconKey: "ollama" },
  { name: "RAG & Agents", category: "AI & ML", iconKey: "agents" },
  { name: "OpenCV", category: "AI & ML", iconKey: "opencv" },

  // Mobile
  { name: "Flutter", category: "Mobile", iconKey: "flutter", primary: true },
  { name: "flutter_gemma", category: "Mobile", iconKey: "gemma" },

  // Web & Backend
  {
    name: "Next.js",
    category: "Web & Backend",
    iconKey: "nextjs",
    primary: true,
  },
  { name: "React", category: "Web & Backend", iconKey: "react" },
  { name: "Tailwind CSS", category: "Web & Backend", iconKey: "tailwind" },
  { name: "FastAPI", category: "Web & Backend", iconKey: "fastapi" },
  { name: "Node.js", category: "Web & Backend", iconKey: "nodejs" },

  // Cloud & Tools
  { name: "AWS", category: "Cloud & Tools", iconKey: "aws" },
  { name: "Docker", category: "Cloud & Tools", iconKey: "docker" },
  { name: "Git", category: "Cloud & Tools", iconKey: "git" },
  { name: "Vercel", category: "Cloud & Tools", iconKey: "vercel" },
] as const;
