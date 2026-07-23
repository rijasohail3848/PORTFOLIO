"use client";

/**
 * CSS starfield used when WebGL is paused/unavailable.
 * Keeps the “universe” feeling instead of a flat black void.
 */
export function UniverseFallback({ denser = false }: { denser?: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#020617]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(14,116,144,0.22),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(91,33,182,0.16),transparent_50%),radial-gradient(ellipse_at_80%_10%,rgba(56,189,248,0.12),transparent_40%)]" />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, rgba(226,232,240,0.7), transparent), radial-gradient(1px 1px at 60% 70%, rgba(103,232,249,0.55), transparent), radial-gradient(1.5px 1.5px at 80% 20%, rgba(226,232,240,0.5), transparent), radial-gradient(1px 1px at 40% 80%, rgba(167,139,250,0.45), transparent), radial-gradient(1px 1px at 10% 60%, rgba(226,232,240,0.4), transparent)",
          backgroundSize: denser ? "220px 220px" : "280px 280px",
        }}
      />
      <div className="absolute top-1/3 right-[18%] h-56 w-56 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="absolute top-1/2 right-[12%] h-40 w-40 rounded-full border border-cyan-300/20 shadow-[0_0_60px_rgba(34,211,238,0.15)]" />
      <div className="absolute top-[42%] right-[14%] h-24 w-24 rounded-full bg-gradient-to-br from-cyan-300/40 via-sky-500/30 to-violet-500/20 blur-sm" />
      <div className="absolute right-0 bottom-1/4 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
    </div>
  );
}
