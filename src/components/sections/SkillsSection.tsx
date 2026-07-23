"use client";

import { useId, useState } from "react";
import { skillCategories, type SkillCategoryId } from "@/data/resume";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const [active, setActive] = useState<SkillCategoryId>("genai");
  const panelId = useId();
  const selected = skillCategories.find((c) => c.id === active)!;

  return (
    <section
      id="skills"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="skills-heading"
          eyebrow="Capabilities"
          title="Skills universe"
          description="Orbiting systems around a production AI stack—select a category to inspect the technologies."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="grid gap-3 sm:grid-cols-2"
          >
            {skillCategories.map((category) => {
              const selectedTab = category.id === active;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`skill-tab-${category.id}`}
                  aria-selected={selectedTab}
                  aria-controls={panelId}
                  tabIndex={selectedTab ? 0 : -1}
                  onClick={() => setActive(category.id)}
                  onKeyDown={(e) => {
                    const index = skillCategories.findIndex((c) => c.id === category.id);
                    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                      e.preventDefault();
                      const next = skillCategories[(index + 1) % skillCategories.length];
                      setActive(next.id);
                      document.getElementById(`skill-tab-${next.id}`)?.focus();
                    }
                    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                      e.preventDefault();
                      const prev =
                        skillCategories[
                          (index - 1 + skillCategories.length) % skillCategories.length
                        ];
                      setActive(prev.id);
                      document.getElementById(`skill-tab-${prev.id}`)?.focus();
                    }
                  }}
                  className={cn(
                    "rounded-2xl border px-4 py-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
                    selectedTab
                      ? "border-cyan-300/40 bg-cyan-400/10 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.12)]"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]",
                  )}
                >
                  <span className="block text-sm font-semibold">{category.title}</span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {category.technologies.length} technologies
                  </span>
                </button>
              );
            })}
          </div>

          <GlassPanel
            className="p-6 sm:p-8"
            as="div"
          >
            <div
              id={panelId}
              role="tabpanel"
              aria-labelledby={`skill-tab-${selected.id}`}
            >
              <h3 className="font-display text-2xl font-semibold text-white">
                {selected.title}
              </h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-cyan-300/20 bg-cyan-400/5 px-3 py-1.5 text-sm text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-slate-500">
                Related capabilities connect through shared production systems: agents,
                retrieval, realtime voice, and backend reliability.
              </p>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
