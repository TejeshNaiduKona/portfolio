export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectStorySection {
  heading: string;
  body: string;
  media?: string;
  caption?: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  categoryLabel: string;
  stack: readonly string[];
  featured: boolean;
  /** Only set when an actual file exists under public/media/. */
  previewVideo?: string;
  /** Only set when an actual file exists under public/media/. */
  coverImage?: string;
  coverAlt: string;
  coverCaption?: string;
  ctaLabel?: string;
  liveUrl?: string;
  githubUrl?: string;
  metrics: readonly ProjectMetric[];
  sections: readonly ProjectStorySection[];
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "smilo",
    index: "01",
    title: "Smilo",
    tagline:
      "Real-time facial emotion detection with quantized ONNX inference.",
    summary:
      "Custom CNN trained on FER-2013 with a dual-mode inference pipeline supporting both static uploads and live webcam prediction.",
    year: "2026",
    role: "Creator & ML Engineer",
    categoryLabel: "ML & Computer Vision · 2026",
    stack: ["Python", "PyTorch", "OpenCV", "ONNX", "Gradio"],
    featured: true,
    coverAlt:
      "Smilo real-time facial emotion detection interface and latency readout",
    ctaLabel: "View on GitHub",
    githubUrl: "https://github.com/TejeshNaiduKona/Smilo",
    metrics: [
      { label: "Model Footprint", value: "~4x smaller" },
      { label: "CPU Latency", value: "< 50ms" },
      { label: "Training Corpus", value: "35K+ imgs" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: "Running facial expression recognition on commodity CPUs typically forces a choice between sluggish frame rates or heavyweight cloud GPU inference.",
      },
      {
        heading: "Architecture & Inference Pipeline",
        body: "Trained a custom CNN on FER-2013 in PyTorch, exported the graph to ONNX with post-training quantization, and wired a dual-mode pipeline (app.py + main.py) serving both Gradio file uploads and live OpenCV webcam streams.",
      },
      {
        heading: "Key Trade-offs & Challenges",
        body: "Accepted slight quantization rounding in exchange for a ~4x smaller artifact and sub-50ms CPU inference. Synchronized OpenCV face-crop bounding boxes with frame capture so live webcam streams remain responsive without blocking while normalizing class imbalance and lighting variance across 35K+ samples.",
      },
      {
        heading: "Outcome",
        body: "Achieved sub-50ms per-frame inference on standard CPU hardware and deployed an interactive Gradio demo on Hugging Face Spaces.",
      },
    ],
  },
  {
    slug: "documind",
    index: "02",
    title: "DocuMind",
    tagline:
      "Citation-backed Document QA with cross-encoder reranking and streaming RAG.",
    summary:
      "Production RAG pipeline ingesting PDF, DOCX, and CSV files with ChromaDB retrieval, cross-encoder reranking, and streamed LLaMA 3 responses.",
    year: "2025",
    role: "AI & Backend Engineer",
    categoryLabel: "AI & Backend · 2025",
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Docker"],
    featured: true,
    coverAlt: "DocuMind document ingestion and citation-backed QA interface",
    metrics: [
      { label: "Retrieval Precision", value: "+30%" },
      { label: "End-to-End Latency", value: "< 3s" },
      { label: "Model", value: "LLaMA 3 8B" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: "Single-stage dense vector search over mixed-format documents frequently surfaces low-signal chunks, driving LLM hallucinations and unverified answers.",
      },
      {
        heading: "Architecture & Reranking Pipeline",
        body: "Built a multi-format ingestion pipeline for PDF, DOCX, and CSV files into ChromaDB, layered a Sentence-Transformers cross-encoder reranker over top-k candidates, and served streamed LLaMA 3 (8B) answers via Groq behind a Dockerized FastAPI and Streamlit service.",
      },
      {
        heading: "Key Trade-offs & Challenges",
        body: "Added a second-stage cross-encoder pass—trading ~120ms of retrieval overhead for a ~30% precision gain while keeping total latency under 3 seconds. Enforced strict source-chunk citation prompts so unsupported queries fail closed, and added rate limiting and request tracing around external Groq API quotas.",
      },
      {
        heading: "Outcome",
        body: "Improved retrieval precision by ~30% with verifiable citation-backed answers and sustained sub-3-second end-to-end streaming responses.",
      },
    ],
  },
  {
    slug: "visual-search-edge-cv",
    index: "03",
    title: "Visual Search & Edge CV",
    tagline:
      "FAISS similarity retrieval, SSD MobileNet V2 detection, and LoRA/PEFT adaptation.",
    summary:
      "Low-latency product image search and real-time object detection built during the Google AI/ML internship at EduSkills Foundations.",
    year: "2025",
    role: "AI/ML Intern — EduSkills",
    categoryLabel: "Edge AI & Retrieval · 2025",
    stack: ["Python", "PyTorch", "FAISS", "MobileNet V2", "LoRA / PEFT"],
    featured: true,
    coverAlt:
      "FAISS visual search latency benchmark and SSD MobileNet V2 detection pipeline",
    metrics: [
      { label: "Retrieval Latency", value: "-60%" },
      { label: "Detection mAP", value: "85%+" },
      { label: "Adaptation", value: "LoRA / PEFT" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: "Brute-force embedding scans and unoptimized detectors introduced excessive retrieval lag and missed real-time throughput targets on edge hardware.",
      },
      {
        heading: "Architecture & Detection Stack",
        body: "Paired an SSD MobileNet V2 object-detection pipeline with a FAISS-indexed image embedding store for nearest-neighbor product search, alongside LoRA/PEFT-adapted language classifiers.",
      },
      {
        heading: "Key Trade-offs & Challenges",
        body: "Replaced exact linear embedding scans with indexed FAISS similarity search, cutting retrieval latency by ~60% with negligible recall loss. Tuned SSD MobileNet V2 anchor scales and confidence thresholds to reach 85%+ mAP while using LoRA/PEFT adapters instead of full fine-tuning within strict compute budgets.",
      },
      {
        heading: "Outcome",
        body: "Cut product-search retrieval latency by ~60% and achieved 85%+ mAP across custom object detection benchmarks.",
      },
    ],
  },
  {
    slug: "digital-notice-board",
    index: "04",
    title: "Digital Notice Board",
    tagline:
      "Role-based full-stack announcement platform with JWT access control.",
    summary:
      "MERN web application providing structured notice publishing, admin/user role separation, and responsive cross-device reading.",
    year: "2025",
    role: "Full-Stack Engineer",
    categoryLabel: "Full-Stack Web · 2025",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
    featured: true,
    coverAlt: "Digital Notice Board role-based management and feed view",
    metrics: [
      { label: "Authorization", value: "JWT + RBAC" },
      { label: "Architecture", value: "REST API" },
      { label: "Client", value: "Responsive" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: "Institutional announcements were scattered across ad-hoc channels with no role-based publishing controls or structured archival.",
      },
      {
        heading: "Architecture & Access Control",
        body: "Built an Express.js and MongoDB REST backend with JWT authentication and admin/user RBAC middleware, paired with a responsive React frontend.",
      },
      {
        heading: "Key Trade-offs & Challenges",
        body: "Chose a straightforward REST + JWT polling model over persistent WebSockets to keep deployment stateless and maintainable. Enforced server-side RBAC checks on every write endpoint rather than relying solely on client-side route guards, and indexed MongoDB notice schemas for fast filtered feeds.",
      },
      {
        heading: "Outcome",
        body: "Delivered a maintainable full-stack notice workflow with clean role separation and consistent usability across desktop and mobile viewports.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): readonly Project[] {
  return PROJECTS.filter((project) => project.featured);
}
