export const profile = {
  name: "Rija Sohail",
  title: "Generative AI Engineer",
  headline: "AI Engineer | Backend AI Systems | LLM Agents | RAG | Voice AI",
  focus: ["LLM Applications", "RAG", "LangChain", "LangGraph", "Multimodal AI"],
  location: "Lahore, Pakistan",
  availability: "Open to Remote AI Engineering Roles",
  email: "rijasohail3848@gmail.com",
  linkedin: "https://linkedin.com/in/rija-sohail-36962a275",
  github: "https://github.com/rijasohail3848",
  resumePath: "/resume_ai.pdf",
  summary:
    "AI Engineer with hands-on experience building production-grade AI agents, RAG platforms, low-latency Voice AI systems, backend APIs, workflow automation tools, and full-stack AI applications. Strong background in Python, FastAPI, AsyncIO, LangGraph, LangChain, REST APIs, WebSockets, vector databases, retrieval pipelines, React, TypeScript fundamentals, and production debugging.",
  summaryExtended:
    "Experienced in taking ambiguous requirements from idea to shipped product: designing architecture, building backend services, integrating external APIs, managing stateful AI workflows, improving latency, debugging failures, documenting systems, and supporting production QA. Focused on building AI systems that are reliable, observable, fast, and usable beyond demos.",
} as const;

export const metrics = [
  {
    id: "chunks",
    value: 200000,
    display: "200K+",
    label: "Indexed knowledge chunks",
    suffix: "+",
    context:
      "Enterprise RAG platform indexing document chunks for source-grounded streaming answers.",
  },
  {
    id: "api-calls",
    value: 80,
    display: "80%",
    label: "Fewer repeated API calls",
    suffix: "%",
    context:
      "Agent workflow caching and session persistence cut redundant tool/API traffic.",
  },
  {
    id: "voice-latency",
    value: 35,
    display: "~35%",
    label: "Voice latency reduction",
    suffix: "%",
    context:
      "End-to-end response time improvement across realtime speech and orchestration pipelines.",
  },
  {
    id: "teams",
    value: 12,
    display: "12+",
    label: "Teams trained",
    suffix: "+",
    context:
      "AI security, secure LLM systems, and responsible AI workshops at Catalytic Security.",
  },
  {
    id: "students",
    value: 100,
    display: "100+",
    label: "Students supported",
    suffix: "+",
    context:
      "Teaching Assistant support for Python, networking, systems, and algorithms at FAST-NUCES.",
  },
  {
    id: "images",
    value: 10000,
    display: "10K+",
    label: "Images indexed",
    suffix: "+",
    context:
      "CLIP + FAISS image retrieval evaluated on 10k+ images with mAP 0.89 and sub-0.5s query latency.",
  },
] as const;

export type SkillCategoryId =
  | "genai"
  | "orchestration"
  | "rag"
  | "ml"
  | "backend"
  | "frontend";

export const skillCategories: {
  id: SkillCategoryId;
  title: string;
  technologies: string[];
}[] = [
  {
    id: "genai",
    title: "GenAI and LLMs",
    technologies: [
      "AI Agents",
      "Agentic Workflows",
      "Prompt Engineering",
      "Structured Outputs",
      "Tool Calling",
      "Function Calling",
      "Multi-Turn State",
      "Human Handoff",
    ],
  },
  {
    id: "orchestration",
    title: "AI orchestration",
    technologies: [
      "LangGraph",
      "LangChain",
      "LLM Orchestration",
      "StateGraph",
      "Deterministic Routing",
      "Workflow Transitions",
    ],
  },
  {
    id: "rag",
    title: "RAG and vector search",
    technologies: [
      "Retrieval-Augmented Generation",
      "FAISS",
      "pgvector",
      "Supabase",
      "Embeddings",
      "Hybrid Retrieval",
      "Metadata Filtering",
      "Query Rewriting",
      "Document Grading",
      "CrossEncoder Reranking",
      "Source-Grounded Answers",
    ],
  },
  {
    id: "ml",
    title: "Machine learning and multimodal AI",
    technologies: [
      "Transformers",
      "Computer Vision",
      "CLIP",
      "Vision Transformers",
      "YOLOv11",
      "Speech-to-Text",
      "Text-to-Speech",
      "VAD",
      "Barge-In",
      "NLP Pipelines",
    ],
  },
  {
    id: "backend",
    title: "Backend and deployment",
    technologies: [
      "Python",
      "FastAPI",
      "AsyncIO",
      "REST APIs",
      "WebSockets",
      "Webhooks",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Linux",
      "Git",
      "AWS Concepts",
      "CI/CD Concepts",
    ],
  },
  {
    id: "frontend",
    title: "Frontend and product engineering",
    technologies: [
      "React.js",
      "JavaScript",
      "TypeScript Fundamentals",
      "Vite",
      "TailwindCSS",
      "Axios",
      "Streaming Interfaces",
      "Multi-Session UI",
      "Dashboards",
      "Authentication",
    ],
  },
];

export const experience = [
  {
    id: "hytgenx",
    company: "HytGenX",
    role: "AI Engineer / Software Engineer, AI Systems",
    location: "Remote",
    dates: "Dec 2025 – Present",
    condensed: [
      "Shipped production conversational AI agents with real-time interaction, API integrations, stateful sessions, and human escalation.",
      "Designed LangGraph and LangChain agent architectures for deterministic routing, tool execution, and multi-turn state.",
      "Built FastAPI backends, Voice AI WebSocket pipelines, and RAG systems with FAISS, pgvector, and hybrid retrieval.",
      "Hardened reliability with retry guards, fallback recovery, structured logging, and production debugging across LLM and speech stacks.",
    ],
    details: [
      "Built and shipped production-grade conversational AI agents for customer-facing workflows involving real-time interaction, API integrations, stateful sessions, retry handling, and human escalation.",
      "Designed LangGraph and LangChain-based agent architectures for deterministic routing, tool execution, multi-turn state, retrieval, structured outputs, and controlled workflow transitions.",
      "Developed scalable Python and FastAPI backend services involving REST APIs, async orchestration, webhook handling, authentication, session persistence, and production reliability controls.",
      "Built real-time Voice AI workflows using WebSocket streaming, speech-to-text, text-to-speech, voice activity detection, interruption handling, and low-latency backend orchestration.",
      "Implemented RAG systems using FAISS, pgvector, embeddings, metadata filtering, hybrid retrieval, reranking, query rewriting, document grading, and grounded answer generation.",
      "Improved AI system reliability through retry guards, state validation, stale-input prevention, fallback recovery, structured logging, and escalation paths for unsafe or incomplete automation.",
      "Optimized performance through streaming execution, caching, prompt tuning, retrieval optimization, provider configuration, and removal of unnecessary processing delays.",
      "Debugged production issues across API calls, LLM outputs, state-machine transitions, speech pipelines, session stores, environment variables, logs, latency traces, and user workflow behavior.",
      "Built cloud-ready session persistence patterns to support durable conversations, restart resilience, workflow recovery, and consistent multi-channel execution.",
      "Worked directly with product, engineering, QA, operations, and business stakeholders to translate real user problems into stable AI workflow behavior.",
      "Created implementation guides, debugging notes, architecture diagrams, QA reports, and reusable agent patterns to help teams ship faster while maintaining system quality.",
      "Built React-based interfaces for AI products including multi-chat sessions, document upload, streaming responses, source display, authentication flows, and operational dashboards.",
    ],
    technologies: [
      "LangGraph",
      "LangChain",
      "FastAPI",
      "Python",
      "FAISS",
      "pgvector",
      "WebSockets",
      "React",
    ],
  },
  {
    id: "catalytic",
    company: "Catalytic Security",
    role: "AI Training and Cybersecurity Program Lead",
    location: "Remote",
    dates: "Jun 2025 – Aug 2025",
    condensed: [
      "Delivered workshops on AI security, secure LLM systems, prompt safety, and responsible AI adoption to 12+ teams.",
      "Mentored interns building AI-driven tools, automation workflows, and generative AI proof-of-concept products.",
      "Communicated technical risks and security recommendations to technical and non-technical audiences.",
    ],
    details: [
      "Delivered workshops on AI security, secure LLM systems, prompt safety, cybersecurity fundamentals, and responsible AI adoption to 12+ teams.",
      "Mentored interns building AI-driven tools, automation workflows, and generative AI proof-of-concept products.",
      "Communicated technical risks, model behavior, implementation tradeoffs, and security recommendations to technical and non-technical audiences.",
    ],
    technologies: ["AI Security", "Secure LLM Systems", "Prompt Safety", "Responsible AI"],
  },
  {
    id: "fast",
    company: "FAST-NUCES",
    role: "Teaching Assistant",
    location: "Lahore, Pakistan",
    dates: "Jan 2025 – Jun 2025",
    condensed: [
      "Assisted 100+ students with Python, networking, socket programming, systems fundamentals, data structures, and algorithms.",
      "Provided hands-on technical support, lab guidance, and clear explanations of programming and system behavior.",
    ],
    details: [
      "Assisted 100+ students with Python, networking, socket programming, systems fundamentals, data structures, algorithms, and debugging.",
      "Provided hands-on technical support, lab guidance, and clear explanations of programming and system behavior.",
    ],
    technologies: ["Python", "Networking", "Data Structures", "Algorithms"],
  },
  {
    id: "rhodium",
    company: "Rhodium Tech",
    role: "AI/ML Research Intern",
    location: "Remote",
    dates: "Apr 2024 – Jun 2024",
    condensed: [
      "Built transformer-based NLP pipelines for clinical entity extraction, classification, and structured retrieval.",
      "Supported model evaluation, domain-specific NLP workflows, and technical documentation.",
    ],
    details: [
      "Built transformer-based NLP pipelines for clinical entity extraction, information extraction, text preprocessing, classification, and structured retrieval.",
      "Supported experimentation with model evaluation, preprocessing strategies, domain-specific NLP workflows, and technical documentation.",
    ],
    technologies: ["Transformers", "NLP", "Clinical IE", "Model Evaluation"],
  },
] as const;

export type ProjectVisual =
  | "rag"
  | "agent"
  | "voice"
  | "vision"
  | "multimodal"
  | "documents"
  | "fraud"
  | "liveness"
  | "retrieval";

export const projects: {
  id: string;
  title: string;
  description: string;
  result: string;
  technologies: string[];
  details: string[];
  visual: ProjectVisual;
  codeUrl?: string;
  demoUrl?: string;
}[] = [
  {
    id: "enterprise-rag",
    title: "Enterprise RAG and Knowledge Assistant Platform",
    description:
      "Full-stack RAG product with persistent conversations, source-grounded answers, document upload, and real-time streaming responses.",
    result: "200K+ indexed document chunks with hybrid cloud/local retrieval fallback",
    technologies: [
      "FastAPI",
      "LangChain",
      "LangGraph",
      "FAISS",
      "pgvector",
      "Supabase",
      "React",
    ],
    details: [
      "Built a full-stack RAG product with 200K+ indexed document chunks, persistent conversations, source-grounded answers, document upload, and real-time streaming responses.",
      "Designed the backend using FastAPI, LangChain, LangGraph, FAISS, pgvector, Supabase, and REST APIs for retrieval, reranking, document grading, query rewriting, and answer generation.",
      "Implemented hybrid retrieval with cloud vector search and local FAISS fallback to improve reliability, availability, and continuity during service degradation.",
      "Added metadata filtering, smart routing, CrossEncoder reranking, document priority logic, and citation workflows to improve answer quality, traceability, and user trust.",
      "Developed a React-based frontend with authentication, multi-chat sessions, PDF/DOCX upload, source display, and streaming chat interactions.",
    ],
    visual: "rag",
  },
  {
    id: "agent-platform",
    title: "Agentic Workflow Automation Platform",
    description:
      "Multi-interface AI agent platform for operational workflows through natural language chat, voice commands, tool execution, and API automation.",
    result: "80% reduction in repeated API calls via caching and session persistence",
    technologies: ["LangGraph", "StateGraph", "Tool Calling", "Python", "Caching"],
    details: [
      "Built a multi-interface AI agent platform for managing operational workflows through natural language chat, voice commands, tool execution, and API-based automation.",
      "Designed a LangGraph StateGraph architecture for deterministic tool execution, replacing manual agent loops with structured, testable, and maintainable state transitions.",
      "Integrated dynamic tool discovery and API interaction patterns to support extensible agents, customer-specific workflows, and scalable automation.",
      "Implemented caching, session persistence, and workflow optimization that reduced repeated API calls by 80%.",
      "Created reusable platform patterns for context management, tool validation, workflow routing, failure handling, structured outputs, and escalation.",
    ],
    visual: "agent",
  },
  {
    id: "voice-ai",
    title: "Low-Latency Conversational Voice AI Platform",
    description:
      "Production-ready AI voice workflows with real-time speech processing, backend orchestration, and stateful call management.",
    result: "Approximately 35% improvement in end-to-end response time",
    technologies: [
      "WebSockets",
      "Speech-to-Text",
      "Text-to-Speech",
      "VAD",
      "Queue-Based Workflows",
    ],
    details: [
      "Built production-ready AI voice workflows using real-time speech processing, backend orchestration, webhook routing, queue-based processing, API integrations, and stateful workflow management.",
      "Developed systems for transcription pipelines, call processing, retry handling, session state, structured form flows, and external API synchronization.",
      "Improved end-to-end response time by approximately 35%.",
      "Resolved race conditions and state corruption in streaming pipelines using per-session locking, state validation, fallback recovery, and controlled state transitions.",
      "Designed failure-safe handoff flows for missing input, invalid state transitions, repeated API errors, and cases requiring human support.",
    ],
    visual: "voice",
  },
  {
    id: "dermavision",
    title: "DERMAVISION",
    description:
      "AI-based acne detection and severity grading system using a YOLOv11 architecture trained on a diversified clinical sample set.",
    result: "90% accuracy with precision and recall both exceeding 0.88",
    technologies: ["YOLOv11", "Computer Vision", "Deep Learning"],
    details: [
      "Developed a deep learning system for acne detection and severity grading using a YOLOv11 architecture.",
      "Addressed dataset diversity by expanding beyond the widely used Acne04 dataset and training on a broader sample set without augmentation.",
      "The model achieved 90% accuracy, with precision and recall both exceeding 0.88 across balanced classes.",
    ],
    visual: "vision",
  },
  {
    id: "multimodal-skin",
    title: "Multimodal Skin Lesion Classification",
    description:
      "Hybrid multimodal model combining dermatoscopic images with structured patient metadata for lesion classification.",
    result: "Weighted average F1-score of 0.77; macro F1 of 0.75 across lesion categories",
    technologies: ["ResNet18", "MLP", "Multimodal Fusion"],
    details: [
      "Explored a hybrid multimodal model combining dermatoscopic images with structured patient metadata (age, skin type, symptoms).",
      "Architecture fused ResNet18-extracted features with an MLP tabular branch.",
      "Achieved 96.7% training accuracy and ~79% validation accuracy, with balanced performance across lesion categories (ACK, BCC, MEL, NEV, SCC, SEK).",
    ],
    visual: "multimodal",
  },
  {
    id: "pdf-rag",
    title: "PDF RAG Chatbot",
    description:
      "Lightweight retrieval-augmented generation chatbot for document interaction using FAISS and Transformer models.",
    result: "Above 84% QA accuracy with latency under 1.5s per query on collections up to 500 PDFs",
    technologies: ["FAISS", "Transformers", "RAG"],
    details: [
      "Implemented a retrieval-augmented generation (RAG) chatbot using FAISS and Transformer models.",
      "Tested on document collections up to 500 PDFs, achieving response accuracy above 84% in QA benchmarks.",
      "Latency remained under 1.5s per query, demonstrating scalability and efficiency for academic and corporate deployment.",
    ],
    visual: "documents",
  },
  {
    id: "fraud",
    title: "Financial Fraud Detection",
    description:
      "Comparative evaluation of supervised models for credit card fraud detection with emphasis on calibration and recall.",
    result: "XGBoost AUC 0.94; Random Forest 91% accuracy; Neural Networks recall 0.89",
    technologies: ["XGBoost", "Random Forest", "Neural Networks"],
    details: [
      "Compared supervised models including Random Forest, XGBoost, and Neural Networks on credit card fraud datasets.",
      "XGBoost achieved the highest AUC score of 0.94, while Random Forest offered better interpretability with an accuracy of 91%.",
      "Neural Networks excelled in recall (0.89), important for minimizing missed fraud cases.",
    ],
    visual: "fraud",
  },
  {
    id: "liveness",
    title: "Face Liveness Detection",
    description:
      "Vision Transformer-based face liveness detection model validated against spoofing attacks.",
    result: "92% accuracy vs CNN baseline of 85%",
    technologies: ["Vision Transformers", "Biometric Security"],
    details: [
      "Developed a Vision Transformer-based face liveness detection model.",
      "Achieved 92% accuracy against spoofing attacks, with robustness validated across multiple test conditions.",
      "Compared to CNN baselines (85% accuracy), ViT outperformed by capturing fine spatial patterns.",
    ],
    visual: "liveness",
  },
  {
    id: "clip-faiss",
    title: "CLIP and FAISS Image Retrieval",
    description:
      "Multimodal image retrieval system integrating CLIP embeddings with FAISS indexing for real-time search.",
    result: "mAP of 0.89 on 10k+ images with query latency under 0.5 seconds",
    technologies: ["CLIP", "FAISS", "Multimodal Embeddings"],
    details: [
      "Built a multimodal image retrieval system integrating CLIP embeddings with FAISS indexing.",
      "On benchmarks of 10k+ images, retrieved relevant images with mean average precision (mAP) of 0.89.",
      "Query latency remained under 0.5 seconds, confirming real-time usability.",
    ],
    visual: "retrieval",
  },
];

export const achievements = [
  {
    id: "degree",
    title: "B.S. Data Science, FAST-NUCES Lahore",
    detail: "2021 – 2025",
  },
  {
    id: "distinction",
    title: "First Class with Distinction",
    detail: "Undergraduate degree classification",
  },
  {
    id: "ielts",
    title: "IELTS Academic Band 8.0",
    detail: "C1 Advanced English proficiency",
  },
  {
    id: "focus",
    title: "Relevant academic focus",
    detail:
      "Python, Data Structures, Algorithms, Databases, Machine Learning, NLP, Backend Systems, Data Engineering",
  },
  {
    id: "dermavision-result",
    title: "DERMAVISION clinical AI result",
    detail: "90% accuracy with precision and recall both exceeding 0.88",
  },
  {
    id: "multimodal-result",
    title: "Multimodal lesion classification",
    detail: "Weighted average F1-score 0.77 across six lesion categories",
  },
  {
    id: "anomaly",
    title: "Streaming anomaly detection",
    detail: "Precision above 85% and recall close to 82% using MDL-based methods",
  },
  {
    id: "hrms",
    title: "Role-Based HRMS System",
    detail:
      "Admin, HR, and Employee workflows with authentication, access control, and dashboard routing",
  },
] as const;

export const education = {
  degree: "B.S. Data Science",
  school: "FAST-NUCES Lahore",
  dates: "2021 – 2025",
  classification: "First Class with Distinction",
  focus: [
    "Python",
    "Data Structures",
    "Algorithms",
    "Databases",
    "Machine Learning",
    "NLP",
    "Backend Systems",
    "Data Engineering",
  ],
  ielts: "IELTS Academic: Band 8.0",
} as const;

export const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "impact", label: "Impact", href: "#impact" },
  { id: "research", label: "Research", href: "#research" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const heroTechRing = [
  "LangGraph",
  "RAG",
  "Voice AI",
  "FastAPI",
  "LangChain",
  "FAISS",
  "Agents",
  "WebSockets",
] as const;
