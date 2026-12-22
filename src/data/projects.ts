export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  ready: boolean;
  /** Optional 5-10s muted .mp4 or .webm demo loop under /media/. */
  videoSrc?: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  stack: readonly string[];
  featured: boolean;
  cover: ProjectMedia;
  metrics: readonly ProjectMetric[];
  problem: string;
  architecture: string;
  challenges: readonly string[];
  outcome: string;
  links: {
    live?: ProjectLink;
    repo?: ProjectLink;
  };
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
    stack: ["Python", "PyTorch", "OpenCV", "ONNX", "Gradio"],
    featured: true,
    cover: {
      src: "/media/smilo-cover.webp",
      alt: "Smilo real-time facial emotion detection interface and latency readout",
      width: 1600,
      height: 1000,
      ready: false,
    },
    metrics: [
      { label: "Model Footprint", value: "~4x smaller" },
      { label: "CPU Latency", value: "< 50ms" },
      { label: "Training Corpus", value: "35K+ imgs" },
    ],
    problem:
      "Running facial expression recognition on commodity CPUs typically forces a choice between sluggish frame rates or heavyweight cloud GPU inference.",
    architecture:
      "Trained a custom CNN on FER-2013 in PyTorch, exported to ONNX with post-training quantization, and wired a dual-mode pipeline (app.py + main.py) serving both Gradio file uploads and live OpenCV webcam streams.",
    challenges: [
      "Trade-off: accepted slight quantization rounding in exchange for a ~4x smaller artifact and sub-50ms CPU inference.",
      "Synchronized OpenCV face-crop bounding boxes with frame capture so live webcam streams stay responsive without blocking.",
      "Normalized class imbalance and lighting variance across FER-2013's 35K+ facial expression samples.",
    ],
    outcome:
      "Achieved sub-50ms per-frame inference on CPU and deployed an interactive Gradio demo on Hugging Face Spaces.",
    links: {
      repo: {
        label: "GitHub",
        href: "https://github.com/TejeshNaiduKona/Smilo",
      },
    },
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
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Docker"],
    featured: true,
    cover: {
      src: "/media/documind-cover.webp",
      alt: "DocuMind document ingestion and citation-backed QA interface",
      width: 1600,
      height: 1000,
      ready: false,
    },
    metrics: [
      { label: "Retrieval Precision", value: "+30%" },
      { label: "End-to-End Latency", value: "< 3s" },
      { label: "Model", value: "LLaMA 3 8B" },
    ],
    problem:
      "Single-stage dense vector search over mixed-format documents frequently surfaces low-signal chunks, driving LLM hallucinations and unverified answers.",
    architecture:
      "Built a multi-format ingestion pipeline into ChromaDB, layered a Sentence-Transformers cross-encoder reranker over top-k candidates, and served streamed LLaMA 3 (8B) answers via Groq behind a Dockerized FastAPI + Streamlit service.",
    challenges: [
      "Trade-off: added a second-stage cross-encoder pass—trading ~120ms of retrieval overhead for a ~30% precision gain while keeping total latency under 3 seconds.",
      "Enforced strict source-chunk citation prompts so unsupported queries fail closed instead of fabricating claims.",
      "Implemented rate limiting and request tracing around external Groq API quotas for concurrent document uploads.",
    ],
    outcome:
      "Improved retrieval precision by ~30% with citation-backed answers and sustained sub-3-second end-to-end streaming responses.",
    links: {},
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
    stack: ["Python", "PyTorch", "FAISS", "MobileNet V2", "LoRA / PEFT"],
    featured: true,
    cover: {
      src: "/media/visual-search-edge-cv-cover.webp",
      alt: "FAISS visual search latency benchmark and SSD MobileNet V2 detection pipeline",
      width: 1600,
      height: 1000,
      ready: false,
    },
    metrics: [
      { label: "Retrieval Latency", value: "-60%" },
      { label: "Detection mAP", value: "85%+" },
      { label: "Adaptation", value: "LoRA / PEFT" },
    ],
    problem:
      "Brute-force embedding scans and unoptimized detectors introduced excessive retrieval lag and missed real-time throughput targets on edge hardware.",
    architecture:
      "Paired an SSD MobileNet V2 object-detection pipeline with a FAISS-indexed image embedding store for nearest-neighbor product search, alongside LoRA/PEFT-adapted language classifiers.",
    challenges: [
      "Trade-off: replaced exact linear embedding scans with indexed FAISS similarity search, cutting retrieval latency by ~60% with negligible recall loss.",
      "Tuned SSD MobileNet V2 anchor scales and confidence thresholds to reach 85%+ mAP on custom datasets.",
      "Used LoRA/PEFT adapters rather than full fine-tuning to adapt pre-trained language models within strict compute budgets.",
    ],
    outcome:
      "Cut product-search retrieval latency by ~60% and achieved 85%+ mAP across custom object detection benchmarks.",
    links: {},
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
    stack: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
    featured: true,
    cover: {
      src: "/media/digital-notice-board-cover.webp",
      alt: "Digital Notice Board role-based management and feed view",
      width: 1600,
      height: 1000,
      ready: false,
    },
    metrics: [
      { label: "Authorization", value: "JWT + RBAC" },
      { label: "Architecture", value: "REST API" },
      { label: "Client", value: "Responsive" },
    ],
    problem:
      "Institutional announcements were scattered across ad-hoc channels with no role-based publishing controls or structured archival.",
    architecture:
      "Built an Express.js and MongoDB REST backend with JWT authentication and admin/user RBAC middleware, paired with a responsive React frontend.",
    challenges: [
      "Trade-off: chose a straightforward REST + JWT polling model over persistent WebSockets to keep deployment stateless and simple.",
      "Enforced server-side RBAC checks on every write endpoint rather than relying solely on client-side route guards.",
      "Structured MongoDB notice and user schemas to keep filtered feed queries fast across desktop and mobile viewports.",
    ],
    outcome:
      "Delivered a maintainable full-stack notice workflow with clean role separation and consistent desktop/mobile usability.",
    links: {},
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): readonly Project[] {
  return PROJECTS.filter((project) => project.featured);
}
