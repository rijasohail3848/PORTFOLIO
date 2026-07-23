"use client";

import { brand } from "@/data/brand";
import { usePortfolioMode, type ExploreMode } from "@/context/PortfolioModeContext";
import { GlassPanel } from "@/components/ui/GlassPanel";

const options: { id: ExploreMode; title: string; description: string }[] = [
  {
    id: "agents",
    title: "AI Agents",
    description: "LangGraph workflows, tools, and automation systems.",
  },
  {
    id: "rag",
    title: "RAG and LLMs",
    description: "Enterprise retrieval, citations, and grounded answers.",
  },
  {
    id: "voice",
    title: "Voice AI",
    description: "Realtime speech pipelines and low-latency call flows.",
  },
  {
    id: "multimodal",
    title: "Multimodal AI",
    description: "Vision, CLIP retrieval, and clinical AI experiments.",
  },
  {
    id: "recruiter",
    title: "Recruiter Overview",
    description: "Fast summary, top projects, résumé, and contacts.",
  },
];

export function RolePicker() {
  const { rolePickerOpen, setRolePickerOpen, setExploreMode, setRecruiterMode } =
    usePortfolioMode();

  if (!rolePickerOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4">
      <GlassPanel className="w-full max-w-2xl p-6 sm:p-8" role="dialog" aria-modal="true" aria-labelledby="role-picker-title">
        <p className="text-xs tracking-[0.24em] text-cyan-300/80 uppercase">
          {brand.monogram} Portfolio
        </p>
        <h2 id="role-picker-title" className="mt-3 font-display text-3xl font-semibold text-white">
          What would you like to explore?
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          The site prioritizes relevant work without hiding the rest of the portfolio.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setExploreMode(option.id);
                setRecruiterMode(option.id === "recruiter");
                setRolePickerOpen(false);
                if (option.id !== "recruiter") {
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-4 text-left transition hover:border-cyan-300/35 hover:bg-cyan-400/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <span className="block font-semibold text-white">{option.title}</span>
              <span className="mt-1 block text-sm text-slate-400">{option.description}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mt-5 text-sm text-slate-400 underline-offset-4 hover:text-slate-200 hover:underline"
          onClick={() => {
            setExploreMode("default");
            setRolePickerOpen(false);
          }}
        >
          Skip and browse everything
        </button>
      </GlassPanel>
    </div>
  );
}
