"use client";

import { useEffect, useState } from "react";
import { labStatus } from "@/data/lab-status";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const lines = [
  `$ whoami`,
  `> ${labStatus.currentPosition}`,
  `$ focus --current`,
  `> ${labStatus.technicalFocus.join(" · ")}`,
  `$ exploring`,
  `> ${labStatus.exploring.join(" · ")}`,
  `$ availability`,
  `> ${labStatus.availability}`,
  `$ roles --preferred`,
  `> ${labStatus.preferredRoles.join(" · ")}`,
];

export function LabTerminal() {
  const reduced = usePrefersReducedMotion();
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    if (reduced) return;
    if (visibleCount >= lines.length) return;
    const timer = window.setTimeout(() => setVisibleCount((c) => c + 1), 420);
    return () => window.clearTimeout(timer);
  }, [visibleCount, reduced]);

  const count = reduced ? lines.length : visibleCount;

  return (
    <GlassPanel className="overflow-hidden font-mono text-sm" aria-label="Lab status terminal">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 text-xs text-slate-500">lab-status · {labStatus.updatedAt}</span>
      </div>
      <div className="space-y-1.5 px-4 py-4 text-slate-300">
        {lines.slice(0, count).map((line) => (
          <p
            key={line}
            className={line.startsWith("$") ? "text-cyan-300" : "text-slate-300"}
          >
            {line}
          </p>
        ))}
        {!reduced && count < lines.length ? (
          <span className="inline-block h-4 w-2 animate-pulse bg-cyan-300/80" aria-hidden />
        ) : null}
      </div>
    </GlassPanel>
  );
}
