export type ArchitectureNode = {
  id: string;
  label: string;
};

export type CaseStudy = {
  slug: string;
  projectId: string;
  title: string;
  eyebrow: string;
  summary: string;
  problem: string;
  role: string;
  architecture: ArchitectureNode[];
  decisions: string[];
  challenges: { challenge: string; solution: string }[];
  outcomes: string[];
  techStack: string[];
  lessons: string[];
  demo: {
    title: string;
    poster: string;
    videoSrc?: string;
    caption: string;
  };
  featured: boolean;
  modes: Array<"agents" | "rag" | "voice" | "multimodal" | "recruiter">;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "voice-ai-platform",
    projectId: "voice-ai",
    title: "Low-Latency Conversational Voice AI Platform",
    eyebrow: "Featured case study · Voice AI",
    summary:
      "Production-ready voice workflows with realtime speech processing, stateful orchestration, and failure-safe handoffs.",
    problem:
      "Customer-facing voice flows needed low-latency responses, reliable session state, and safe recovery when speech pipelines, APIs, or user input failed mid-call.",
    role:
      "AI Engineer responsible for realtime Voice AI workflows, WebSocket streaming orchestration, speech pipeline integration, session state controls, and production debugging across STT/TTS and backend services.",
    architecture: [
      { id: "call", label: "Audio Stream" },
      { id: "ws", label: "WebSocket" },
      { id: "stt", label: "Speech-to-Text" },
      { id: "graph", label: "LangGraph / Orchestration" },
      { id: "apis", label: "APIs / RAG / Tools" },
      { id: "tts", label: "Text-to-Speech" },
      { id: "caller", label: "Caller" },
    ],
    decisions: [
      "Used WebSocket streaming for continuous speech interaction instead of turn-only batch exchanges.",
      "Separated transcription, workflow state, and external API synchronization to isolate failure domains.",
      "Added per-session locking and state validation to prevent race conditions in streaming pipelines.",
      "Designed explicit human-handoff paths for missing input, invalid transitions, and repeated API errors.",
    ],
    challenges: [
      {
        challenge: "Race conditions and state corruption during overlapping speech events.",
        solution:
          "Introduced per-session locking, controlled state transitions, and fallback recovery for unsafe updates.",
      },
      {
        challenge: "End-to-end latency across STT, orchestration, APIs, and TTS.",
        solution:
          "Streamed execution, removed unnecessary processing delays, and tightened provider/orchestration timing.",
      },
    ],
    outcomes: [
      "Approximately 35% improvement in end-to-end response time.",
      "Failure-safe handoff flows for incomplete automation and repeated API errors.",
      "Production-ready voice workflows with retry handling and stateful call management.",
    ],
    techStack: [
      "WebSockets",
      "Speech-to-Text",
      "Text-to-Speech",
      "VAD",
      "Barge-In",
      "Queue-Based Workflows",
      "Python",
      "FastAPI",
    ],
    lessons: [
      "Realtime voice systems fail at state boundaries more often than at model quality alone.",
      "Latency work only sticks when reliability controls stay in place.",
      "Human escalation is a product feature, not an afterthought.",
    ],
    demo: {
      title: "Voice AI call stages",
      poster: "/demos/voice-poster.svg",
      videoSrc: "/demos/voice-demo.mp4",
      caption: "Muted demo placeholder — add a 20–45s clip at public/demos/voice-demo.mp4",
    },
    featured: true,
    modes: ["voice", "agents", "recruiter"],
  },
  {
    slug: "enterprise-rag",
    projectId: "enterprise-rag",
    title: "Enterprise RAG and Knowledge Assistant Platform",
    eyebrow: "Featured case study · RAG",
    summary:
      "Full-stack RAG product with 200K+ indexed chunks, hybrid retrieval fallback, source-grounded answers, and streaming chat.",
    problem:
      "Teams needed a durable knowledge assistant that could search large document collections, cite sources, survive retrieval outages, and support multi-session conversations.",
    role:
      "Built the FastAPI/LangChain/LangGraph retrieval backend, hybrid FAISS/pgvector retrieval path, citation workflows, and React streaming frontend for authenticated multi-chat use.",
    architecture: [
      { id: "docs", label: "Documents" },
      { id: "chunk", label: "Chunking" },
      { id: "embed", label: "Embeddings" },
      { id: "store", label: "FAISS / pgvector" },
      { id: "rerank", label: "Reranking / Grading" },
      { id: "llm", label: "LLM" },
      { id: "answer", label: "Cited Answer" },
    ],
    decisions: [
      "Indexed 200K+ document chunks for broad enterprise knowledge coverage.",
      "Combined cloud vector search with local FAISS fallback for continuity during service degradation.",
      "Added metadata filtering, query rewriting, document grading, and CrossEncoder reranking before answer generation.",
      "Exposed citations and source display in the React UI to improve trust and traceability.",
    ],
    challenges: [
      {
        challenge: "Retrieval quality and hallucinated or weakly grounded answers.",
        solution:
          "Layered hybrid retrieval, reranking, document priority logic, and citation workflows.",
      },
      {
        challenge: "Availability when cloud vector search degraded.",
        solution:
          "Local FAISS fallback to keep retrieval continuity during service degradation.",
      },
    ],
    outcomes: [
      "200K+ indexed document chunks with persistent conversations and streaming responses.",
      "Hybrid cloud/local retrieval for improved reliability and availability.",
      "Source-grounded answers with PDF/DOCX upload and multi-chat sessions.",
    ],
    techStack: [
      "FastAPI",
      "LangChain",
      "LangGraph",
      "FAISS",
      "pgvector",
      "Supabase",
      "CrossEncoder",
      "React",
    ],
    lessons: [
      "Fallback retrieval paths matter as much as peak retrieval quality.",
      "Citations turn RAG from a chat demo into a usable knowledge product.",
      "Query rewriting and grading reduce noisy context before generation.",
    ],
    demo: {
      title: "RAG answers with citations",
      poster: "/demos/rag-poster.svg",
      videoSrc: "/demos/rag-demo.mp4",
      caption: "Muted demo placeholder — add a 20–45s clip at public/demos/rag-demo.mp4",
    },
    featured: true,
    modes: ["rag", "agents", "recruiter"],
  },
  {
    slug: "agent-workflow-platform",
    projectId: "agent-platform",
    title: "Agentic Workflow Automation Platform",
    eyebrow: "Featured case study · AI Agents",
    summary:
      "Multi-interface agent platform for chat, voice commands, tool execution, and API automation on LangGraph StateGraphs.",
    problem:
      "Operational workflows needed extensible automation that could execute tools deterministically, persist sessions, and avoid brittle manual agent loops.",
    role:
      "Designed the LangGraph StateGraph architecture, dynamic tool discovery patterns, caching/session persistence, and reusable failure-handling patterns for customer-specific workflows.",
    architecture: [
      { id: "input", label: "Chat / Voice" },
      { id: "router", label: "StateGraph Router" },
      { id: "tools", label: "Tool Discovery" },
      { id: "exec", label: "Tool Execution" },
      { id: "cache", label: "Cache / Session" },
      { id: "api", label: "External APIs" },
      { id: "out", label: "Structured Output" },
    ],
    decisions: [
      "Replaced manual agent loops with LangGraph StateGraph transitions for testable workflow behavior.",
      "Integrated dynamic tool discovery so agents could extend to customer-specific APIs.",
      "Cached repeated work and persisted sessions to cut redundant API traffic.",
      "Standardized escalation, validation, and structured outputs across workflows.",
    ],
    challenges: [
      {
        challenge: "Unmaintainable free-form agent loops and unpredictable tool use.",
        solution:
          "Moved to deterministic StateGraph transitions with explicit routing and validation.",
      },
      {
        challenge: "Repeated API calls increasing cost and latency.",
        solution:
          "Implemented caching and session persistence that reduced repeated API calls by 80%.",
      },
    ],
    outcomes: [
      "80% reduction in repeated API calls.",
      "Reusable patterns for tool validation, routing, failure handling, and escalation.",
      "Extensible multi-interface automation across chat and voice command entry points.",
    ],
    techStack: [
      "LangGraph",
      "StateGraph",
      "Tool Calling",
      "Python",
      "Caching",
      "Session Persistence",
    ],
    lessons: [
      "Deterministic graphs scale better than ad-hoc agent loops in production.",
      "Caching is an architecture decision, not only an optimization tweak.",
      "Escalation and structured outputs make agents operable by other teams.",
    ],
    demo: {
      title: "LangGraph tool execution",
      poster: "/demos/agent-poster.svg",
      videoSrc: "/demos/agent-demo.mp4",
      caption: "Muted demo placeholder — add a 20–45s clip at public/demos/agent-demo.mp4",
    },
    featured: true,
    modes: ["agents", "rag", "recruiter"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudyByProjectId(projectId: string) {
  return caseStudies.find((study) => study.projectId === projectId);
}
