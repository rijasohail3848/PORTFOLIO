"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number;
  display: string;
  label: string;
  className?: string;
};

export function AnimatedCounter({
  value,
  display,
  label,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(display);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || animated.current) return;
    animated.current = true;

    if (reduced) return;

    const isApprox = display.startsWith("~");
    const hasK = /K\+/i.test(display);
    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(value * eased);

      if (hasK) {
        const k = Math.round(current / 1000);
        setShown(`${k}K+`);
      } else if (display.endsWith("%")) {
        setShown(`${isApprox ? "~" : ""}${current}%`);
      } else if (display.endsWith("+")) {
        setShown(`${current}+`);
      } else {
        setShown(String(current));
      }

      if (t < 1) frame = requestAnimationFrame(tick);
      else setShown(display);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced, value, display]);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <p className="font-display text-3xl font-semibold tracking-tight text-cyan-300 sm:text-4xl">
        {shown}
      </p>
      <p className="mt-2 text-sm text-slate-400">{label}</p>
    </div>
  );
}
