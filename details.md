Update Hero.tsx, Capabilities.tsx, Header.tsx, Footer.tsx, and src/data/projects.ts using these details. Keep all copy concise, factual, and free of generic filler phrases.

1. Identity, Hero & Capabilities (Hero.tsx, Capabilities.tsx)
- Name: Kona Tejesh Naidu
- Role / Title: AI & Software Engineer
- Availability Pill: Open to Software & AI roles
- Hero Headline (split cleanly across 3 lines for MaskText):
  1. "Engineering AI systems"
  2. "and cross-platform software"
  3. "from first principles."
- Short Hero Bio: Building practical machine learning pipelines, on-device inference apps, and fast, minimal web and mobile interfaces.
- Capabilities (3 pillars for Capabilities.tsx):
  - 01 / Applied AI & Optimization: PyTorch, Hugging Face Transformers, ONNX export, pruning, quantization, RAG, and agent evaluation.
  - 02 / On-Device & Mobile Engineering: Flutter, Dart, Ollama, LiteRT-LM, and flutter_gemma for local, low-latency model execution.
  - 03 / Systems & Full-Stack Software: Python, TypeScript, Next.js, first-principles data structures & algorithms, and AWS.

2. Local Timezone (Header.tsx)
- Use a fixed IANA timezone: `Asia/Kolkata` for all visitors.
- Display formatted time with `tabular-nums` alongside `IST` (e.g., `14:32 IST`).

3. Contact & Resume (Footer.tsx, public/resume.pdf)
- Email: [your-email@domain.com]
- GitHub: https://github.com/TejeshNaiduKona
- LinkedIn: [https://www.linkedin.com/in/your-handle]
- Resume: Wire the resume link directly to `/resume.pdf` (`target="_blank" rel="noopener noreferrer"`); I will drop the PDF into `d:\portfolio\public\resume.pdf`.

4. Flagship Projects (src/data/projects.ts)
Keep all 3–4 projects concise and technical. Use clean monochrome aspect-[16/10] placeholders for any missing `/media/...` files and list the exact filenames I need to add.

- Project 01: Smilo
  - Year / Role: 2026 | Creator & ML Engineer
  - Stack: [e.g., Python, PyTorch, OpenCV, Streamlit/FastAPI]
  - Links: GitHub: https://github.com/TejeshNaiduKona/Smilo | Live: [URL or omit]
  - Problem: [1 sentence on what Smilo detects/predicts and why]
  - Architecture: Dual-mode inference pipeline (`app.py` + `main.py`) supporting both static file uploads and real-time webcam prediction.
  - Key Trade-off: [1 sentence—e.g., balancing frame-rate latency vs. model accuracy on CPU]
  - Outcome / Metric: [e.g., real-time FPS, accuracy, or key takeaway]

- Project 02: [Project Name — e.g., On-Device Flutter + Local LLM App]
  - Year / Role: [2025 or 2026] | [Your Role]
  - Stack: [e.g., Flutter, Dart, LiteRT-LM, flutter_gemma]
  - Links: GitHub: [URL] | Live: [URL or omit]
  - Problem: [1 sentence]
  - Architecture: [1–2 sentences on how the frontend and model runtime connect]
  - Key Trade-off: [1 sentence—e.g., memory footprint vs. response quality]
  - Outcome / Metric: [Concrete result]

- Project 03: [Project Name — e.g., RAG / AI Agent or Systems Project]
  - Year / Role: [Year] | [Your Role]
  - Stack: [4–5 core tools]
  - Links: GitHub: [URL] | Live: [URL or omit]
  - Problem: [1 sentence]
  - Architecture: [1–2 sentences]
  - Key Trade-off: [1 sentence]
  - Outcome / Metric: [Concrete result]