"use client";

import { useState } from "react";
import { achievements, education } from "@/data/resume";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function AchievementsSection() {
  const [selected, setSelected] = useState<string>(achievements[0].id);
  const active = achievements.find((item) => item.id === selected) ?? achievements[0];

  return (
    <section
      id="achievements"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
      aria-labelledby="achievements-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="achievements-heading"
          eyebrow="Constellation"
          title="Achievements and education"
          description="Academic distinction and selected research outcomes from the résumé and research record."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {achievements.map((item) => {
              const isActive = item.id === selected;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item.id)}
                  className={cn(
                    "rounded-2xl border px-4 py-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
                    isActive
                      ? "border-violet-300/40 bg-violet-400/10 text-violet-100"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20",
                  )}
                  aria-pressed={isActive}
                >
                  <span className="mb-2 inline-block h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                  <span className="block text-sm font-semibold">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <GlassPanel className="p-6">
              <p className="text-xs tracking-[0.2em] text-cyan-300/80 uppercase">
                Selected
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                {active.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {active.detail}
              </p>
            </GlassPanel>

            <GlassPanel className="p-6">
              <p className="text-xs tracking-[0.2em] text-cyan-300/80 uppercase">
                Education
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {education.school} · {education.dates}
              </p>
              <p className="mt-3 text-sm text-cyan-100/90">
                {education.classification}
              </p>
              <p className="mt-2 text-sm text-slate-400">{education.ielts}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {education.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-400"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
