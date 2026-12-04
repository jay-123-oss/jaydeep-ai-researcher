/**
 * Centralized Content Configuration for Jaydeep Prajapati's Portfolio.
 * Edit this file to update navbar, biography, profile photo, timeline,
 * projects, research papers (with thumbnails & PDFs), or footer links
 * without touching layout files.
 */

window.PORTFOLIO_CONTENT = {
  intro: {
    name: "Jaydeep Prajapati",
    tagline: "Full Stack Developer & AI Researcher · Independent Systems Builder",
    photo: "assets/profile.jpeg",
    photoAlt: "Jaydeep Prajapati",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/jay-123-oss",
        icon: "assets/cgithub.svg",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/jaydeep-prajapati-a97988358/",
        icon: "assets/clinkedin.svg",
      },
      {
        label: "X (Twitter)",
        href: "https://x.com/JaydeepPRA88908",
        icon: "assets/cx.svg",
      },
      {
        label: "Dev.to",
        href: "https://dev.to/jaydeep_prajapati_972f0a4",
        icon: "assets/cdevto.svg",
      },
      {
        label: "Reddit",
        href: "https://www.reddit.com/user/Jaydeep_AI0001/",
        icon: "assets/creddit.svg",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/ai.by.jaydeep/?hl=en",
        icon: "assets/cinstagram.svg",
      },
    ],
    // Encoded with ROT13 (matching karpathy.ai's anti-spambot pattern)
    emailRot13: "wnlqrrccenwncngv30941@tznvy.pbz",
    emailNote: "Khurai, Sagar, MP, India · Full Stack Developer & AI Researcher at Lanos IT Company.",
  },

  nav: {
    brand: "Jaydeep Prajapati",
    links: [
      { label: "Timeline", href: "#history" },
      { label: "Bio", href: "#bio" },
      { label: "Blog", href: "#writing-band" },
      { label: "Projects", href: "#pet-projects" },
      { label: "Research & Papers", href: "#publications-section" },
      { label: "Resume (PDF)", href: "assets/docs/jaydeep-prajapati-resume.pdf" },
      { label: "GitHub", href: "https://github.com/jay-123-oss" },
    ],
  },

  // Timeline: Career, Research & Education Milestones (distinct from Pet Projects)
  timeline: [
    {
      timespan: "Current",
      image: "assets/logo-lanos.png",
      imageAlt: "Lanos IT Company",
      html: '<a href="https://search.brave.com/go/v1#Afh_3gwm3iNiaxKzdAHuQsvtiYPQBRvURwlZTMmmgcYA7P2cNXUz4lUbdG7o4BeziPM9uzrXnuB1y-ZTfVVbjNZoB2jCpKDBJRHWs8S0D9JKEW1FsOzq2oWBQKVSwkIRznh0AAZ465dEAykfzVYQyeFq6JhzTdRjsexKVWe2F4cEkYnTcr_Acyv2dLbia1dSffUIDQ"><strong>Lanos IT Company</strong></a> — Working as a <strong>Full Stack Developer &amp; AI Researcher</strong>, building full-stack web platforms, backend APIs, and applied AI systems.',
    },
    {
      timespan: "2025 -",
      image: "assets/proj-rkmj.svg",
      imageAlt: "Independent AI & Robotics Research",
      html: '<strong>Independent AI &amp; Robotics Systems Research</strong> — Developing <a href="https://github.com/jay-123-oss/Tech-rkj-framwork">Tech-RKJ</a> (zero-backpropagation continual learning in Rust SIMD), <a href="https://github.com/jay-123-oss/RKJM-core">RKMJ-Core</a> (1.58-bit ternary inference), and <a href="https://github.com/jay-123-oss/wave-core-">Wave-Stack</a> (sub-microsecond <code>no_std</code> Rust obstacle avoidance for micro-UAVs).',
    },
    {
      timespan: "2024 - 2028",
      image: "assets/logo-gsce.png",
      imageAlt: "Gyan Sagar College of Engineering",
      html: '<strong>B.Tech in Computer Science &amp; Engineering</strong> — <a href="https://search.brave.com/go/v1#AZxM484zqw0VaxKzOAGzpmnATDVS_5AX6pOzhbGXgBH8UGwEe41_KsyI3Wfp9vibHzYXNLyz8g0e0BQ14fDPLssESieq0fl1zthWLxBGARRG0gchM7gkMrRycDugxYv9-cY2dJauzOuMPF92mr9tVZajH40OdpGkmF4vLMVbr6SgSvHu7YMH">Gyan Sagar College of Engineering (RGPV)</a>, Sagar, MP (Sep 2024 – Aug 2028, expected). Focus on AI/ML, Python, FastAPI, SQL, and systems architecture.',
    },
    {
      timespan: "Higher Ed",
      image: "assets/logo-school.png",
      imageAlt: "S.P. Jain Gurukul School, Khurai",
      html: '<strong>12th (Mathematics)</strong> — <a href="https://search.brave.com/go/v1#AVBYiF6SR6aLaxKy_AF49Kqj73Q9NfyRoz7LuOWVgNi4UZnJH4WKSmmsNu35IiXD56yoF5Pije_r_efzwvXevtk4kH7XoTkQZXY9DNYngw6yvliJrhCfKHjW13CuCqnwPVQu53v4y5BocMofHJ295mDUH5i4gGiQZo7FE3L3tvHPfzvhf7-BBzJXSAg">S.P. Jain Gurukul School, Khurai</a>, Sagar, MP.',
    },
  ],

  bio: [
    "I am a Full Stack Developer and AI Researcher at Lanos IT Company, and a Computer Science & Engineering undergraduate (B.Tech, expected 2028) at Gyan Sagar College of Engineering, Sagar, MP.",
    "My engineering and research work spans full-stack development (Python, FastAPI, SQL, React, TypeScript) and low-level AI/robotics systems in C++ and Rust. In research, I focus on low-cost and low-power AI, reducing computational operations (FLOPs), continual learning without backpropagation (Tech-RKJ), 1.58-bit ternary quantization (RKMJ-Core), and sub-microsecond autonomous flight software (Wave-Stack).",
  ],

  talks: [],
  teaching: { introHtml: "", items: [] },
  writing: {
    introHtml:
      'I write engineering notes and technical deep dives here and on <a href="https://dev.to/jaydeep_prajapati_972f0a4">Dev.to</a>. Selected posts:',
    posts: [
      {
        date: "Dec 2026",
        title: "Tech-RKJ: Zero-Backpropagation Continual Learning in Rust & Python",
        href: "blog/tech-rkj.html",
      },
      {
        date: "Oct 2026",
        title: "Wave-Stack: Sub-Microsecond Obstacle Avoidance on Micro-UAV Flight Controllers (Report)",
        href: "assets/docs/wave-stack-validation-report.pdf",
      },
      {
        date: "2025",
        title: "30 Days of Tech Research (Notes & Experiments)",
        href: "https://github.com/jay-123-oss/30-Days-Tech-Research",
      },
    ],
  },

  projects: [
    {
      name: "Tech-RKJ",
      subtitle: "Zero-Backpropagation Continual Learning Framework (PyPI: tech-rkj)",
      image: "assets/papers/tech-rkj/page-1.jpg",
      description:
        "Deterministic ML and continual streaming learning framework in Rust & Python (PyO3). Delivers single-pass closed-form solves and sub-10µs zero-allocation RLS rank-1 updates without catastrophic forgetting, runtime SIMD dispatch (AVX-512, AVX2+FMA, ARM NEON), full scikit-learn compliance, TorchSubspaceHead for PyTorch backbones, and bit-exact .rkj v2.0 mmap serialization.",
      tech: "Rust, Python (PyO3), PyTorch, SIMD (AVX-512 / AVX2 / NEON), scikit-learn",
      links: [
        { label: "GitHub", href: "https://github.com/jay-123-oss/Tech-rkj-framwork" },
        { label: "PyPI", href: "https://pypi.org/project/tech-rkj/" },
        { label: "Technical Report", href: "assets/papers/tech-rkj/page-1.jpg" },
      ],
    },
    {
      name: "RKMJ-Core",
      subtitle: "High-Performance 1.58-Bit Multimodal Engine",
      image: "assets/proj-rkmj.svg",
      description:
        "An ultra-low-latency 1.58-bit ternary LLM framework replacing FP32 GEMM with Carry-Save Addition (CSA) and bitwise popcount kernels. Features 2-bit ternary weight packing (~15.8x/16x compression), AVX2/BMI2/OpenMP CPU kernels, O(1) contiguous KV-caching, custom C++ Straight-Through Estimator (STE) autograd, PyTorch drop-in layers (rkmj.nn.CSALinear, CSATransformerBlock), native .rkmjbin serialization, and multimodal (Text, Vision, Audio) support.",
      tech: "C++, OpenMP, AVX2/BMI2, Python, PyTorch (PyBind11), Rust (wave_brain_core)",
      links: [
        { label: "GitHub", href: "https://github.com/jay-123-oss/RKJM-core" },
        { label: "Tech-RKJ", href: "https://github.com/jay-123-oss/Tech-rkj-framwork" },
      ],
    },
    {
      name: "Wave-Stack (Wave-Core Robotics)",
      subtitle: "Sub-Microsecond Autonomous Robotics & Flight Software",
      image: "assets/proj-wave.svg",
      description:
        "A deterministic, allocation-free obstacle-avoidance and perception stack written in pure #![no_std] Rust with a C-ABI HAL for STM32 / Pixhawk (PX4 & ArduPilot), removing the need for a 15–30W companion computer. Uses a continuous wave-potential field, 360° spatial memory ring, and tangential curl breakout (<1.5 µs control cycle, ~0.78 µs host CPU, 0 heap bytes, 53 KB flash, ≤50 KB SRAM). In 1,200 held-out forest runs, achieves 92.0% dense-forest success (vs 76.8% A*) and 2.8× clearance over standard VFH; 68 library + 10 runtime + 135 ESP32 firmware tests passing.",
      tech: "Rust (#![no_std]), C-ABI HAL, STM32 / Pixhawk, ESP32, 4096-bit HDC/VSA",
      links: [
        { label: "GitHub (wave-core)", href: "https://github.com/jay-123-oss/wave-core-" },
        { label: "Validation Report PDF", href: "assets/docs/wave-stack-validation-report.pdf" },
        { label: "Exec Summary PDF", href: "assets/docs/wave-stack-exec-summary.pdf" },
      ],
    },
    {
      name: "L-ARC",
      subtitle: "AI-Powered Education Platform",
      image: "assets/proj-larc.svg",
      description:
        "An educational and learning management platform built for structured technical courses, study materials, quizzes, and interactive student/admin dashboards.",
      tech: "TypeScript, HTML/CSS, Node.js, Docker",
      links: [
        { label: "GitHub (l-arc)", href: "https://github.com/jay-123-oss/l-arc" },
      ],
    },
    {
      name: "Hindu Scriptures RAG",
      subtitle: "Agentic Knowledge Retrieval System",
      image: "assets/proj-rag.svg",
      description:
        "An agentic retrieval-augmented generation system designed for grounded question answering and structured passage retrieval across Hindu scriptural and philosophical corpora.",
      tech: "Python, Retrieval-Augmented Generation (RAG), AI Agents",
      links: [],
    },
    {
      name: "Trinetra — AI Vision Assistant",
      subtitle: "Offline Mobile Spatial & Safety Vision",
      image: "assets/proj-agent.svg",
      description:
        "An offline/local-first AI vision assistant focused on real-time object detection, safety, navigation, and spatial awareness on mobile devices.",
      tech: "YOLO, ONNX Runtime, Computer Vision, Depth Estimation, Android CameraX / ARCore",
      links: [
        { label: "GitHub (Trinetra)", href: "https://github.com/jay-123-oss/Trinetra" },
        { label: "AI Sentinel", href: "https://github.com/jay-123-oss/Trinetra-AI-Sentinel" },
      ],
    },
    {
      name: "AI-Agent Travel Planning & Job Hunter",
      subtitle: "LangGraph Multi-Agent Workflows",
      image: "assets/proj-agent.svg",
      description:
        "Agentic workflow applications: AI-Agent Travel Planning System (LangGraph, LangChain, Python, PostgreSQL) for automated itinerary orchestration, and AI Job Hunter (Python, FastAPI, LangGraph, PostgreSQL, React & TypeScript) for automated job discovery, evaluation, and tracking.",
      tech: "Python, FastAPI, LangGraph, LangChain, PostgreSQL, React, TypeScript",
      links: [
        { label: "Travel Agent", href: "https://github.com/jay-123-oss/AI-Agent-Travel-Planning-System-using-LangGraph" },
        { label: "AI Job Hunter", href: "https://github.com/jay-123-oss/job-aotumation" },
        { label: "Second Brain", href: "https://github.com/jay-123-oss/Second-Brain" },
      ],
    },
  ],

  // Research Papers, Technical Reports & Whitepapers (lightweight thumbnails + external PDF/page links)
  publications: [
    {
      title:
        "Tech-RKJ: Zero-Backpropagation Multi-Head Orthogonal Subspace Recursive Least Squares for Continual Learning on Frozen Foundation Models",
      venue: "Preprint · NeurIPS-Style Technical Report",
      year: "2026",
      authors: "Jaydeep Prajapati (Department of Engineering, Gyan Sagar College of Engineering, RGPV)",
      image: "assets/papers/tech-rkj/page-1.jpg",
      href: "assets/papers/tech-rkj/page-1.jpg",
      abstract:
        "Introduces Tech-RKJ, a zero-backpropagation continual learning framework powered by multi-head orthogonal subspace projection and SIMD-accelerated (AVX-512/AVX2/FMA/NEON) Recursive Least Squares (RLS) in Rust with Python (PyO3) and PyTorch bindings. Retains 95.4% prior-task accuracy (93.16% vs 0.00% PyTorch Adam) on sequential AG News with frozen distilbert-base-uncased at 618.0 µs CPU update latency and 9.08 MB footprint.",
      links: [
        { label: "GitHub", href: "https://github.com/jay-123-oss/Tech-rkj-framwork" },
        { label: "PyPI", href: "https://pypi.org/project/tech-rkj/" },
        { label: "Page 1", href: "assets/papers/tech-rkj/page-1.jpg" },
        { label: "Page 2 (Math)", href: "assets/papers/tech-rkj/page-2.jpg" },
        { label: "Page 3 (RLS)", href: "assets/papers/tech-rkj/page-3.jpg" },
        { label: "Page 4 (Rust SIMD)", href: "assets/papers/tech-rkj/page-4.jpg" },
        { label: "Page 5 (Results)", href: "assets/papers/tech-rkj/page-5.jpg" },
        { label: "Page 6 (Conclusion)", href: "assets/papers/tech-rkj/page-6.jpg" },
      ],
    },
    {
      title:
        "Wave-Stack: Software Validation & Benchmark Report for Sub-Microsecond Obstacle Avoidance on Micro-UAV Flight Controllers",
      venue: "Technical Validation Report & Executive Summary",
      year: "Oct 2026",
      authors: "Jaydeep Prajapati (Robotics and Autonomous Systems Developer)",
      image: "assets/paper-1.svg",
      href: "assets/docs/wave-stack-validation-report.pdf",
      pdfUrl: "assets/docs/wave-stack-validation-report.pdf",
      abstract:
        "Documents software-level validation of Wave-Stack (no_std Rust, ≤50 KB SRAM, 53 KB flash, 0 heap bytes): <1.5 µs control cycle (~0.78 µs host CPU), 92.0% dense-forest success over 1,200 held-out runs (seeds 1600–1999 vs 76.8% A*), 2.8× obstacle clearance (0.302 m vs 0.109 m VFH), and 10,080 broad stress-suite runs.",
      links: [
        { label: "Executive Summary PDF", href: "assets/docs/wave-stack-exec-summary.pdf" },
        { label: "Pitch Deck PDF", href: "assets/docs/wave-stack-pitch-deck.pdf" },
        { label: "GitHub", href: "https://github.com/jay-123-oss/wave-core-" },
      ],
    },
    {
      title: "Low-Cost, Low-Power AI & Computational FLOPs Reduction",
      venue: "Research Focus",
      year: "2025",
      authors: "Jaydeep Prajapati",
      image: "assets/paper-2.svg",
      abstract:
        "Ongoing research on reducing computational operations (FLOPs), training time, memory usage, and inference latency via 1.58-bit ternary quantization, pruning, knowledge distillation, and CPU-friendly operator design.",
      links: [
        { label: "RKMJ-Core Repo", href: "https://github.com/jay-123-oss/RKJM-core" },
        { label: "30-Days-Tech-Research", href: "https://github.com/jay-123-oss/30-Days-Tech-Research" },
      ],
    },
  ],

  misc: [
    'Resume: <a href="assets/docs/jaydeep-prajapati-resume.pdf">Jaydeep Prajapati — Resume (PDF)</a>.',
    'All public repositories are hosted at <a href="https://github.com/jay-123-oss">github.com/jay-123-oss</a>.',
    'Other repositories include <a href="https://github.com/jay-123-oss/Research-Agent">Research-Agent</a>, <a href="https://github.com/jay-123-oss/spatial-safety-ar">spatial-safety-ar</a>, <a href="https://github.com/jay-123-oss/omni-x">omni-x</a>, <a href="https://github.com/jay-123-oss/Vison-X">Vison-X</a>, and <a href="https://github.com/jay-123-oss/deep-learning-implementation">deep-learning-implementation</a>.',
    "0 frameworks were used to build this website — just semantic HTML5, CSS3, and minimal vanilla JavaScript with a centralized content configuration.",
  ],

  footer: {
    links: [
      {
        label: "jaydeepprajapati30941@gmail.com",
        href: "mailto:jaydeepprajapati30941@gmail.com",
        icon: "assets/cemail.svg",
      },
      {
        label: "@JaydeepPRA88908",
        href: "https://x.com/JaydeepPRA88908",
        icon: "assets/cx.svg",
      },
      {
        label: "jaydeep-prajapati-a97988358",
        href: "https://www.linkedin.com/in/jaydeep-prajapati-a97988358/",
        icon: "assets/clinkedin.svg",
      },
      {
        label: "jaydeep_prajapati_972f0a4",
        href: "https://dev.to/jaydeep_prajapati_972f0a4",
        icon: "assets/cdevto.svg",
      },
      {
        label: "u/Jaydeep_AI0001",
        href: "https://www.reddit.com/user/Jaydeep_AI0001/",
        icon: "assets/creddit.svg",
      },
      {
        label: "@ai.by.jaydeep",
        href: "https://www.instagram.com/ai.by.jaydeep/?hl=en",
        icon: "assets/cinstagram.svg",
      },
      {
        label: "jay-123-oss",
        href: "https://github.com/jay-123-oss",
        icon: "assets/cgithub.svg",
      },
    ],
    notes: [
      "Full Stack Developer & AI Researcher at Lanos IT Company. I build low-cost, low-power AI systems, continual learning engines (Tech-RKJ), and autonomous flight software (Wave-Stack).",
      'Based in Khurai, Sagar, MP, India · <a href="assets/docs/jaydeep-prajapati-resume.pdf">Download Resume (PDF)</a>',
    ],
  },
};
