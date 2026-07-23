"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/resume";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type PreloaderProps = {
  progress: number;
  ready: boolean;
  onComplete: () => void;
};

export function Preloader({ progress, ready, onComplete }: PreloaderProps) {
  const reduced = usePrefersReducedMotion();
  const [leave, setLeave] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setLeave(true), reduced ? 0 : 400);
    return () => window.clearTimeout(timer);
  }, [ready, reduced]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!leave ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.6 }}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio experience"
        >
          <div className="relative w-[min(90vw,28rem)] px-6 text-center">
            <div className="mx-auto mb-8 h-16 w-16 rounded-full border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_40px_rgba(34,211,238,0.35)]">
              <div className="absolute inset-3 animate-pulse rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-violet-500 opacity-80" />
            </div>
            <p className="font-display text-2xl font-semibold text-slate-50">
              {profile.name}
            </p>
            <p className="mt-2 text-sm tracking-[0.2em] text-slate-400 uppercase">
              Initializing AI laboratory
            </p>
            <div className="mt-8 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-[width] duration-300"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {Math.round(progress * 100)}%
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
