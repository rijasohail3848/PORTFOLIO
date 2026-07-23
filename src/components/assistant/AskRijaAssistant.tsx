"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import {
  assistantAnswers,
  assistantMeta,
  matchAssistantQuery,
} from "@/data/assistant-knowledge";
import { usePortfolioMode } from "@/context/PortfolioModeContext";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";

type ChatItem = {
  role: "user" | "assistant";
  text: string;
  links?: { label: string; href: string }[];
};

export function AskRijaAssistant() {
  const { assistantOpen, setAssistantOpen } = usePortfolioMode();
  const panelId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatItem[]>([
    {
      role: "assistant",
      text: `${assistantMeta.disclaimer} Ask about Voice AI, RAG, agents, impact, or role fit.`,
      links: assistantAnswers.slice(0, 4).map((a) => ({
        label: a.questionExamples[0],
        href: `#ask:${a.id}`,
      })),
    },
  ]);

  useEffect(() => {
    if (assistantOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [assistantOpen]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const matched = matchAssistantQuery(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: matched.answer, links: matched.links },
    ]);
    setInput("");
  };

  const onLink = (href: string) => {
    if (href.startsWith("#ask:")) {
      const id = href.replace("#ask:", "");
      const entry = assistantAnswers.find((a) => a.id === id);
      if (entry?.questionExamples[0]) ask(entry.questionExamples[0]);
      return;
    }
    if (href.startsWith("/#") || href.startsWith("#")) {
      const id = href.replace("/#", "").replace("#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      setAssistantOpen(false);
      return;
    }
    window.open(href, "_self", "noopener,noreferrer");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setAssistantOpen(true)}
        className="fixed right-4 bottom-24 z-50 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-[rgba(6,12,24,0.92)] px-4 py-2.5 text-sm text-cyan-100 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition hover:border-cyan-300/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 md:bottom-28"
        aria-haspopup="dialog"
        aria-expanded={assistantOpen}
        aria-controls={panelId}
      >
        <Sparkles size={16} aria-hidden />
        Ask Rija’s AI
      </button>

      {assistantOpen ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-end bg-black/45 p-4 sm:items-center sm:p-6"
          role="presentation"
          onClick={() => setAssistantOpen(false)}
        >
          <GlassPanel
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Ask Rija’s AI résumé assistant"
            className="flex h-[min(70vh,36rem)] w-full max-w-md flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-white">
                  <MessageCircle size={16} className="text-cyan-300" aria-hidden />
                  {assistantMeta.name}
                </p>
                <p className="mt-1 text-xs text-slate-400">{assistantMeta.disclaimer}</p>
              </div>
              <button
                type="button"
                onClick={() => setAssistantOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
                aria-label="Close assistant"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={cn(
                    "max-w-[95%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                    message.role === "user"
                      ? "ml-auto bg-cyan-400/15 text-cyan-50"
                      : "bg-white/5 text-slate-200",
                  )}
                >
                  <p>{message.text}</p>
                  {message.links?.length ? (
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {message.links.map((link) => (
                        <li key={link.href + link.label}>
                          <button
                            type="button"
                            onClick={() => onLink(link.href)}
                            className="rounded-full border border-cyan-300/25 px-2.5 py-1 text-xs text-cyan-200 hover:bg-cyan-400/10"
                          >
                            {link.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>

            <form
              className="border-t border-white/10 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
            >
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Voice AI, RAG, impact…"
                  className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-300/40 focus:outline-none"
                  aria-label="Ask a question about Rija’s résumé"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-cyan-400/90 px-3 text-slate-950 hover:bg-cyan-300"
                  aria-label="Send question"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </GlassPanel>
        </div>
      ) : null}
    </>
  );
}
