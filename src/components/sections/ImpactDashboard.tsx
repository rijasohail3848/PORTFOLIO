"use client";

import { metrics } from "@/data/resume";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ImpactDashboard() {
  return (
    <section
      id="impact"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
      aria-labelledby="impact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="impact-heading"
          eyebrow="Engineering impact"
          title="Verified results"
          description="Only metrics that appear in the résumé or research record—each with production context."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <GlassPanel key={metric.id} className="p-5 sm:p-6">
              <AnimatedCounter
                value={metric.value}
                display={metric.display}
                label={metric.label}
              />
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {metric.context}
              </p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
