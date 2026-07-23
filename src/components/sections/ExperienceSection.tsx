"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { experience } from "@/data/resume";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string>(experience[0].id);

  return (
    <section
      id="experience"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.9fr)]">
        <div className="min-w-0">
          <SectionHeading
            id="experience-heading"
            eyebrow="Career timeline"
            title="Experience"
            description="Stations across production AI systems, security education, teaching, and research."
          />

          <div className="relative">
            <div
              className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-cyan-400/50 via-violet-400/30 to-transparent"
              aria-hidden
            />

            <ol className="space-y-8">
              {experience.map((job, index) => {
                const isOpen = openId === job.id;
                const isActive = activeId === job.id;
                const bullets = isOpen ? job.details : job.condensed;

                return (
                  <li key={job.id} className="relative">
                    <div
                      className={cn(
                        "absolute top-8 left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2",
                        isActive
                          ? "border-cyan-300 bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.8)]"
                          : "border-slate-500 bg-slate-800",
                      )}
                      aria-hidden
                    />

                    <GlassPanel
                      as="article"
                      className={cn(
                        "ml-10 p-5 transition sm:p-6",
                        isActive &&
                          "border-cyan-300/30 shadow-[0_0_40px_rgba(34,211,238,0.08)]",
                      )}
                      onMouseEnter={() => setActiveId(job.id)}
                      onFocusCapture={() => setActiveId(job.id)}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300/80 uppercase">
                            {job.dates}
                          </p>
                          <h3 className="mt-2 font-display text-xl font-semibold text-white">
                            {job.role}
                          </h3>
                          <p className="mt-1 text-sm text-slate-300">
                            {job.company} · {job.location}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[10px] tracking-wider uppercase",
                            isActive
                              ? "bg-cyan-400/15 text-cyan-200"
                              : "bg-white/5 text-slate-500",
                          )}
                        >
                          Station {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {bullets.map((item) => (
                          <li
                            key={item}
                            className="relative pl-4 text-sm leading-relaxed text-slate-300 before:absolute before:top-2 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                        {job.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-400"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {job.details.length > job.condensed.length ? (
                        <button
                          type="button"
                          className="mt-5 inline-flex items-center gap-1.5 text-sm text-cyan-300 transition hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                          aria-expanded={isOpen}
                          onClick={() => setOpenId(isOpen ? null : job.id)}
                        >
                          {isOpen ? (
                            <>
                              Hide details <ChevronUp size={16} aria-hidden />
                            </>
                          ) : (
                            <>
                              View details <ChevronDown size={16} aria-hidden />
                            </>
                          )}
                        </button>
                      ) : null}
                    </GlassPanel>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Reserved viewport for the persistent 3D universe on desktop */}
        <div
          className="pointer-events-none relative hidden min-h-[28rem] lg:block"
          aria-hidden
        >
          <div className="sticky top-28 h-[70vh] rounded-[2rem] border border-white/5 bg-transparent" />
        </div>
      </div>
    </section>
  );
}
