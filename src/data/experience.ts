export interface BackgroundEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  meta?: string;
}

export const EXPERIENCE_ITEMS: readonly BackgroundEntry[] = [
  {
    role: "AI/ML Intern",
    organization: "EduSkills Foundations (Google AI/ML)",
    location: "Remote",
    period: "Apr 2025 — Jun 2025",
    summary:
      "Built real-time SSD MobileNet V2 object-detection pipelines (85%+ mAP), prototyped FAISS product image search cutting retrieval latency by ~60%, and applied LoRA/PEFT fine-tuning.",
  },
  {
    role: "Independent AI & Software Builder",
    organization: "Open Source & Product Projects",
    location: "Visakhapatnam",
    period: "2024 — Present",
    summary:
      "Shipping applied ML and full-stack software from first principles—including quantized ONNX vision pipelines (Smilo), cross-encoder RAG services (DocuMind), and on-device LLM interfaces.",
  },
] as const;

export const EDUCATION_ITEMS: readonly BackgroundEntry[] = [
  {
    role: "B.Tech in Data Science",
    organization: "Raghu Engineering College",
    location: "Visakhapatnam",
    period: "Aug 2023 — Apr 2026",
    meta: "CGPA 8.40",
    summary:
      "Coursework in data structures, algorithms, machine learning, database management systems, and distributed software design.",
  },
  {
    role: "Diploma in Computer Engineering",
    organization: "Dr. B.R.A.G.M.R Polytechnic",
    location: "Rajahmundry",
    period: "Dec 2020 — Mar 2023",
    meta: "CGPA 8.28",
    summary:
      "Foundational training in C, SQL, operating systems, computer networks, and object-oriented programming.",
  },
] as const;
