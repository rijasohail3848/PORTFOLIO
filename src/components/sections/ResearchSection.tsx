"use client";

import { FileText } from "lucide-react";
import { research } from "@/data/research";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResearchSection() {
  return (
    <section
      id="research"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
      aria-labelledby="research-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="research-heading"
          eyebrow="Research laboratory"
          title="Research profile"
          description="Academic and experimental work separated from commercial product delivery."
        />

        <GlassPanel className="mb-6 p-6">
          <h3 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
            Research interests
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {research.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-violet-300/20 bg-violet-400/5 px-3 py-1.5 text-sm text-slate-200"
              >
                {interest}
              </li>
            ))}
          </ul>
        </GlassPanel>

        <div className="grid gap-4 md:grid-cols-2">
          {research.highlights.map((item) => (
            <GlassPanel key={item.id} as="article" className="p-5">
              <h3 className="font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.summary}
              </p>
              <p className="mt-3 text-sm text-cyan-100/90">{item.result}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-400"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          ))}
        </div>

        <div className="mt-8">
          <LinkButton
            href={research.pdfPath}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={16} /> View research profile PDF
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
