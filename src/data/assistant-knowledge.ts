export type AssistantLink = {
  label: string;
  href: string;
};

export type AssistantAnswer = {
  id: string;
  keywords: string[];
  questionExamples: string[];
  answer: string;
  links: AssistantLink[];
};

export const assistantMeta = {
  name: "Ask Rija’s AI",
  disclaimer:
    "AI résumé assistant trained only on Rija’s résumé, project, and research information. Not a general-purpose chatbot.",
} as const;

export const assistantAnswers: AssistantAnswer[] = [
  {
    id: "voice",
    keywords: ["voice", "speech", "stt", "tts", "websocket", "call", "latency", "vad"],
    questionExamples: ["What Voice AI systems has Rija built?"],
    answer:
      "Rija built production-ready low-latency conversational Voice AI workflows using WebSocket streaming, speech-to-text, text-to-speech, VAD, interruption handling, queue-based processing, and stateful session management. End-to-end response time improved by approximately 35%, with failure-safe handoffs for missing input and repeated API errors.",
    links: [
      { label: "Voice AI case study", href: "/projects/voice-ai-platform" },
      { label: "Projects", href: "/#projects" },
      { label: "Impact metrics", href: "/#impact" },
    ],
  },
  {
    id: "rag",
    keywords: [
      "rag",
      "retrieval",
      "faiss",
      "pgvector",
      "embedding",
      "vector",
      "citation",
      "knowledge",
      "document",
    ],
    questionExamples: ["Which technologies does she use for RAG?"],
    answer:
      "For RAG, Rija uses FastAPI, LangChain, LangGraph, FAISS, pgvector, Supabase, embeddings, hybrid retrieval, metadata filtering, query rewriting, document grading, and CrossEncoder reranking. Her enterprise knowledge assistant indexes 200K+ document chunks and returns source-grounded streaming answers with a local FAISS fallback for availability.",
    links: [
      { label: "Enterprise RAG case study", href: "/projects/enterprise-rag" },
      { label: "Skills · RAG", href: "/#skills" },
      { label: "Projects", href: "/#projects" },
    ],
  },
  {
    id: "agents",
    keywords: ["agent", "langgraph", "langchain", "tool", "workflow", "stategraph", "automation"],
    questionExamples: ["What AI agent platforms has she built?"],
    answer:
      "She designed LangGraph and LangChain agent architectures for deterministic routing, tool execution, multi-turn state, retrieval, and structured outputs. The agentic workflow platform replaced manual agent loops with StateGraphs and reduced repeated API calls by 80% through caching and session persistence.",
    links: [
      { label: "Agent workflow case study", href: "/projects/agent-workflow-platform" },
      { label: "Experience · HytGenX", href: "/#experience" },
      { label: "Skills · orchestration", href: "/#skills" },
    ],
  },
  {
    id: "impact",
    keywords: ["metric", "measur", "improve", "result", "impact", "percent", "latency", "80", "200k"],
    questionExamples: ["What measurable improvements has she achieved?"],
    answer:
      "Verified outcomes include 200K+ indexed knowledge chunks, 80% fewer repeated API calls, ~35% faster end-to-end voice response time, workshops delivered to 12+ teams, support for 100+ students as a TA, and CLIP/FAISS image retrieval evaluated on 10k+ images (mAP 0.89).",
    links: [
      { label: "Engineering impact", href: "/#impact" },
      { label: "Projects", href: "/#projects" },
      { label: "Research", href: "/#research" },
    ],
  },
  {
    id: "fit",
    keywords: ["suitable", "hire", "why", "fit", "role", "recruiter", "engineer", "strength"],
    questionExamples: ["Why is she suitable for an AI Engineer role?"],
    answer:
      "Rija ships production AI systems end-to-end: agents, RAG platforms, Voice AI, FastAPI backends, and React interfaces. She focuses on reliability—retry guards, fallbacks, logging, state validation—and has measurable impact across latency, retrieval scale, and API efficiency. She is based in Lahore and open to remote AI engineering roles.",
    links: [
      { label: "Why hire me", href: "/why-hire-me" },
      { label: "Recruiter overview", href: "/#home" },
      { label: "Download résumé", href: "/resume_ai.pdf" },
    ],
  },
  {
    id: "stack",
    keywords: ["tech", "stack", "python", "fastapi", "react", "skill", "language"],
    questionExamples: ["What is her core technical stack?"],
    answer:
      "Core stack: Python, FastAPI, AsyncIO, LangGraph, LangChain, REST APIs, WebSockets, FAISS, pgvector, Supabase, PostgreSQL, React, TypeScript fundamentals, TailwindCSS, Docker, and production debugging practices across LLM and speech systems.",
    links: [
      { label: "Skills", href: "/#skills" },
      { label: "Experience", href: "/#experience" },
    ],
  },
  {
    id: "research",
    keywords: ["research", "dermavision", "multimodal", "vision", "thesis", "clip", "liveness"],
    questionExamples: ["What research has she done?"],
    answer:
      "Research work includes DERMAVISION (90% acne detection accuracy), multimodal skin lesion classification, streaming anomaly detection, ViT face liveness (92%), CLIP+FAISS image retrieval (mAP 0.89 on 10k+ images), and a PDF RAG chatbot with >84% QA accuracy.",
    links: [
      { label: "Research lab", href: "/#research" },
      { label: "Research PDF", href: "/research-activities.pdf" },
    ],
  },
  {
    id: "experience",
    keywords: ["experience", "hytgenx", "work", "job", "catalytic", "intern", "fast"],
    questionExamples: ["Where has she worked?"],
    answer:
      "Current role: AI Engineer / Software Engineer, AI Systems at HytGenX (Dec 2025–Present). Previously: AI Training and Cybersecurity Program Lead at Catalytic Security, Teaching Assistant at FAST-NUCES, and AI/ML Research Intern at Rhodium Tech.",
    links: [
      { label: "Experience timeline", href: "/#experience" },
      { label: "About", href: "/#about" },
    ],
  },
];

export const assistantFallback: AssistantAnswer = {
  id: "fallback",
  keywords: [],
  questionExamples: [],
  answer:
    "I can answer from Rija’s résumé and project record only. Try asking about Voice AI, RAG technologies, measurable impact, agent workflows, research, or role fit.",
  links: [
    { label: "Projects", href: "/#projects" },
    { label: "Impact", href: "/#impact" },
    { label: "Ask examples", href: "/#assistant" },
  ],
};

export function matchAssistantQuery(query: string): AssistantAnswer {
  const q = query.toLowerCase();
  let best: AssistantAnswer | null = null;
  let bestScore = 0;

  for (const entry of assistantAnswers) {
    const score = entry.keywords.reduce(
      (sum, keyword) => (q.includes(keyword) ? sum + 1 : sum),
      0,
    );
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }

  return bestScore > 0 && best ? best : assistantFallback;
}
