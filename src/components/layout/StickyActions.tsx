"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { profile } from "@/data/resume";
import { usePortfolioMode } from "@/context/PortfolioModeContext";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

export function StickyActions() {
  const { setRecruiterMode, setAssistantOpen } = usePortfolioMode();
  const [copied, setCopied] = useState<"email" | "link" | null>(null);

  const copy = async (kind: "email" | "link", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  const itemClass =
    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-slate-200 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

  return (
    <div className="fixed bottom-4 left-1/2 z-50 hidden -translate-x-1/2 md:block">
      <div className="flex items-center gap-1 rounded-full border border-white/12 bg-[rgba(6,12,24,0.88)] px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl">
        <a className={itemClass} href={profile.resumePath} target="_blank" rel="noopener noreferrer">
          <Download size={14} /> Résumé
        </a>
        <a className={itemClass} href={`mailto:${profile.email}`}>
          <Mail size={14} /> Email
        </a>
        <a
          className={itemClass}
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <LinkedInIcon size={14} /> LinkedIn
        </a>
        <a
          className={itemClass}
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon size={14} /> GitHub
        </a>
        <button
          type="button"
          className={itemClass}
          onClick={() => copy("email", profile.email)}
        >
          {copied === "email" ? <Check size={14} /> : <Copy size={14} />}
          {copied === "email" ? "Copied" : "Copy email"}
        </button>
        <button
          type="button"
          className={itemClass}
          onClick={() => copy("link", window.location.origin)}
        >
          {copied === "link" ? <Check size={14} /> : <Copy size={14} />}
          Profile
        </button>
        <button
          type="button"
          className={cn(itemClass, "text-cyan-200")}
          onClick={() => setRecruiterMode(true)}
        >
          Recruiter
        </button>
        <button
          type="button"
          className={cn(itemClass, "text-cyan-200")}
          onClick={() => setAssistantOpen(true)}
        >
          Ask AI
        </button>
      </div>
    </div>
  );
}
