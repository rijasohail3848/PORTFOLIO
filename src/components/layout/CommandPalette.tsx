"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/data/resume";
import { usePortfolioMode } from "@/context/PortfolioModeContext";
import { GlassPanel } from "@/components/ui/GlassPanel";

type Command = {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
};

export function CommandPalette() {
  const router = useRouter();
  const {
    commandOpen,
    setCommandOpen,
    setRecruiterMode,
    setForceReducedMotion,
    forceReducedMotion,
    setAssistantOpen,
  } = usePortfolioMode();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      }
      if (e.key === "Escape") setCommandOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen, setCommandOpen]);

  const commands = useMemo<Command[]>(
    () => [
      {
        id: "voice",
        label: "Go to Voice AI case study",
        run: () => router.push("/projects/voice-ai-platform"),
      },
      {
        id: "rag",
        label: "View RAG case study",
        run: () => router.push("/projects/enterprise-rag"),
      },
      {
        id: "agent",
        label: "View agent workflow case study",
        run: () => router.push("/projects/agent-workflow-platform"),
      },
      {
        id: "resume",
        label: "Open résumé",
        run: () => window.open(profile.resumePath, "_blank", "noopener,noreferrer"),
      },
      {
        id: "email",
        label: "Copy email",
        run: () => void navigator.clipboard.writeText(profile.email),
      },
      {
        id: "motion",
        label: forceReducedMotion ? "Enable motion" : "Toggle reduced motion",
        run: () => setForceReducedMotion(!forceReducedMotion),
      },
      {
        id: "recruiter",
        label: "Enter recruiter mode",
        run: () => setRecruiterMode(true),
      },
      {
        id: "assistant",
        label: "Open Ask Rija’s AI",
        run: () => setAssistantOpen(true),
      },
      {
        id: "hire",
        label: "hire rija",
        hint: "Easter egg",
        run: () => {
          setRecruiterMode(true);
          setAssistantOpen(true);
        },
      },
    ],
    [
      router,
      forceReducedMotion,
      setForceReducedMotion,
      setRecruiterMode,
      setAssistantOpen,
    ],
  );

  const filtered = commands.filter((command) =>
    command.label.toLowerCase().includes(query.toLowerCase()),
  );

  if (!commandOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/55 p-4 pt-[12vh]"
      onClick={() => setCommandOpen(false)}
      role="presentation"
    >
      <GlassPanel
        className="w-full max-w-lg overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a command… (Ctrl/⌘ K)"
          className="w-full border-b border-white/10 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500"
          aria-label="Filter commands"
        />
        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.map((command) => (
            <li key={command.id}>
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 hover:bg-white/5"
                onClick={() => {
                  command.run();
                  setCommandOpen(false);
                  setQuery("");
                }}
              >
                <span>{command.label}</span>
                {command.hint ? (
                  <span className="text-xs text-slate-500">{command.hint}</span>
                ) : null}
              </button>
            </li>
          ))}
          {!filtered.length ? (
            <li className="px-3 py-4 text-sm text-slate-500">No matching commands</li>
          ) : null}
        </ul>
      </GlassPanel>
    </div>
  );
}
