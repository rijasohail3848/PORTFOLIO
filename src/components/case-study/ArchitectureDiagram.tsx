"use client";

import { useEffect, useState } from "react";
import type { ArchitectureNode } from "@/data/case-studies";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type ArchitectureDiagramProps = {
  nodes: ArchitectureNode[];
  title: string;
};

export function ArchitectureDiagram({ nodes, title }: ArchitectureDiagramProps) {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const active = reduced ? nodes.length - 1 : step;

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % nodes.length);
    }, 1100);
    return () => window.clearInterval(timer);
  }, [nodes.length, reduced]);

  return (
    <div
      className="rounded-2xl border border-white/12 bg-white/[0.03] p-4 sm:p-5"
      aria-label={`${title} architecture`}
    >
      <p className="mb-4 text-xs tracking-[0.2em] text-cyan-300/80 uppercase">
        Architecture
      </p>
      <ol className="flex flex-wrap items-center gap-2">
        {nodes.map((node, index) => (
          <li key={node.id} className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-xl border px-3 py-2 text-sm transition",
                index <= active
                  ? "border-cyan-300/40 bg-cyan-400/10 text-cyan-50"
                  : "border-white/10 bg-white/[0.02] text-slate-500",
              )}
            >
              {node.label}
            </span>
            {index < nodes.length - 1 ? (
              <span className="text-slate-600" aria-hidden>
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      {reduced ? (
        <p className="mt-3 text-xs text-slate-500">
          Reduced-motion view shows the full pipeline at once.
        </p>
      ) : null}
    </div>
  );
}
