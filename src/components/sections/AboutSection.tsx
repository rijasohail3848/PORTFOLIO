"use client";

import { brand } from "@/data/brand";
import { profile } from "@/data/resume";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LabTerminal } from "@/components/sections/LabTerminal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Profile"
          title="About"
          description="Production-minded AI engineering across agents, retrieval systems, voice pipelines, and reliable backends."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <GlassPanel className="p-6 sm:p-8">
            <h3 id="about-heading" className="sr-only">
              Professional summary
            </h3>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              {profile.summary}
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
              {profile.summaryExtended}
            </p>
            <p className="mt-6 border-t border-white/10 pt-5 text-base leading-relaxed text-cyan-100/90">
              {brand.personalStatement}
            </p>
          </GlassPanel>

          <div className="space-y-4">
            <GlassPanel className="overflow-hidden p-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.photoPath}
                alt={brand.photoAlt}
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="border-t border-white/10 px-4 py-3">
                <p className="font-display text-lg text-white">{profile.name}</p>
                <p className="text-sm text-slate-400">{profile.title}</p>
              </div>
            </GlassPanel>
            <GlassPanel className="p-5">
              <h3 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
                Engineering principles
              </h3>
              <ul className="mt-3 space-y-2">
                {brand.principles.map((principle) => (
                  <li key={principle} className="text-sm leading-relaxed text-slate-300">
                    • {principle}
                  </li>
                ))}
              </ul>
            </GlassPanel>
            <div className="lg:hidden">
              <LabTerminal />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
