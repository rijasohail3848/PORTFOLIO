"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { getCaseStudyByProjectId } from "@/data/case-studies";
import { projects, type ProjectVisual } from "@/data/resume";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePortfolioMode } from "@/context/PortfolioModeContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

function ProjectGlyph({ visual }: { visual: ProjectVisual }) {
  const common = "h-14 w-14 rounded-xl border border-cyan-300/25 bg-cyan-400/10";
  switch (visual) {
    case "rag":
      return (
        <div className={cn(common, "relative overflow-hidden")} aria-hidden>
          <div className="absolute inset-x-2 top-2 h-1.5 rounded bg-cyan-300/50" />
          <div className="absolute inset-x-3 top-5 h-1 rounded bg-violet-300/40" />
          <div className="absolute right-2 bottom-2 h-5 w-5 rounded-full bg-cyan-300/40 blur-[1px]" />
        </div>
      );
    case "agent":
      return (
        <div className={cn(common, "grid place-items-center")} aria-hidden>
          <div className="h-3 w-3 rounded-full bg-cyan-300" />
          <div className="mt-1 flex gap-2">
            <span className="h-2 w-2 rounded-full bg-violet-300/80" />
            <span className="h-2 w-2 rounded-full bg-sky-300/80" />
            <span className="h-2 w-2 rounded-full bg-fuchsia-300/70" />
          </div>
        </div>
      );
    case "voice":
      return (
        <div className={cn(common, "flex items-end justify-center gap-1 pb-3")} aria-hidden>
          {[8, 14, 10, 16, 9, 13, 7].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-cyan-300/80"
              style={{ height: h }}
            />
          ))}
        </div>
      );
      case "vision":
      return (
        <div className={cn(common, "relative")} aria-hidden>
          <div className="absolute inset-3 border border-dashed border-cyan-300/50" />
          <div className="absolute top-2 left-2 h-2 w-2 border-t border-l border-cyan-200" />
          <div className="absolute top-2 right-2 h-2 w-2 border-t border-r border-cyan-200" />
          <div className="absolute bottom-2 left-2 h-2 w-2 border-b border-l border-cyan-200" />
          <div className="absolute right-2 bottom-2 h-2 w-2 border-r border-b border-cyan-200" />
        </div>
      );
    case "multimodal":
      return (
        <div className={cn(common, "flex items-center justify-center gap-1")} aria-hidden>
          <span className="h-4 w-4 rounded bg-sky-300/50" />
          <span className="h-4 w-4 rounded-full bg-violet-300/50" />
          <span className="h-1 w-5 rounded bg-cyan-300/70" />
        </div>
      );
    case "documents":
      return (
        <div className={cn(common, "p-3")} aria-hidden>
          <div className="h-full rounded border border-white/20 bg-white/5 p-1.5">
            <div className="mb-1 h-1 rounded bg-white/30" />
            <div className="mb-1 h-1 rounded bg-white/20" />
            <div className="h-1 w-2/3 rounded bg-white/15" />
          </div>
        </div>
      );
    case "fraud":
      return (
        <div className={cn(common, "relative overflow-hidden")} aria-hidden>
          <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_40%,rgba(34,211,238,0.25)_50%,transparent_60%)]" />
          <div className="absolute inset-3 rounded border border-rose-300/30" />
        </div>
      );
    case "liveness":
      return (
        <div className={cn(common, "relative grid place-items-center")} aria-hidden>
          <div className="h-8 w-8 rounded-full border-2 border-cyan-300/60" />
          <div className="absolute h-3 w-3 rounded-full bg-cyan-300/70" />
        </div>
      );
    case "retrieval":
      return (
        <div className={cn(common, "grid grid-cols-3 gap-1 p-3")} aria-hidden>
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "rounded-sm",
                i === 4 ? "bg-cyan-300/70" : "bg-white/15",
              )}
            />
          ))}
        </div>
      );
  }
}

export function ProjectsSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();
  const { exploreMode } = usePortfolioMode();

  const ordered = useMemo(() => {
    const modeMap: Record<string, string[]> = {
      agents: ["agent-platform", "voice-ai", "enterprise-rag"],
      rag: ["enterprise-rag", "pdf-rag", "agent-platform"],
      voice: ["voice-ai", "agent-platform", "enterprise-rag"],
      multimodal: ["dermavision", "multimodal-skin", "clip-faiss", "liveness"],
      recruiter: ["voice-ai", "enterprise-rag", "agent-platform"],
      default: [],
    };
    const priority = modeMap[exploreMode] ?? [];
    return [...projects].sort((a, b) => {
      const ai = priority.indexOf(a.id);
      const bi = priority.indexOf(b.id);
      if (ai === -1 && bi === -1) return 0;
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
  }, [exploreMode]);

  return (
    <section
      id="projects"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects-heading"
          eyebrow="Project galaxy"
          title="Selected systems"
          description="Featured case studies first for recruiters—plus the broader project set. Mode filters prioritize without hiding work."
        />

        {exploreMode !== "default" && exploreMode !== "recruiter" ? (
          <p className="mb-6 text-sm text-cyan-200/80">
            Prioritizing {exploreMode.replace("-", " ")} work based on your focus choice.
          </p>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {ordered.map((project, index) => {
            const isOpen = openId === project.id;
            const caseStudy = getCaseStudyByProjectId(project.id);
            return (
              <motion.div
                key={project.id}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.04 }}
                whileHover={reduced ? undefined : { y: -4, rotateX: 2, rotateY: -2 }}
                style={{ transformPerspective: 900 }}
              >
                <GlassPanel as="article" className="flex h-full flex-col p-5 sm:p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <ProjectGlyph visual={project.visual} />
                    <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] tracking-wider text-slate-500 uppercase">
                      {caseStudy ? "Case study" : project.visual}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <p className="mt-4 rounded-xl border border-cyan-300/15 bg-cyan-400/5 px-3 py-2 text-sm text-cyan-100/90">
                    {project.result}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-400"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {isOpen ? (
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {project.details.map((detail) => (
                        <li
                          key={detail}
                          className="text-sm leading-relaxed text-slate-300"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-auto flex flex-wrap gap-3 pt-5">
                    {caseStudy ? (
                      <a
                        href={`/projects/${caseStudy.slug}`}
                        className="inline-flex items-center text-sm font-medium text-cyan-300 hover:text-cyan-200"
                      >
                        Open case study
                      </a>
                    ) : null}
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : project.id)}
                    >
                      {isOpen ? (
                        <>
                          Hide details <ChevronUp size={16} aria-hidden />
                        </>
                      ) : (
                        <>
                          Expand details <ChevronDown size={16} aria-hidden />
                        </>
                      )}
                    </button>
                  </div>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
