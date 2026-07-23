"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "desktop" | "tablet" | "mobile" | "low";

function detectTier(): DeviceTier {
  if (typeof window === "undefined") return "desktop";

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  if (cores <= 4 || memory <= 4) {
    if (width < 768) return "mobile";
    return "low";
  }

  if (width < 768 || (isTouch && width < 900)) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("desktop");

  useEffect(() => {
    const update = () => setTier(detectTier());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return tier;
}

export function particleBudget(tier: DeviceTier): number {
  switch (tier) {
    case "desktop":
      return 1200;
    case "tablet":
      return 500;
    case "low":
      return 250;
    case "mobile":
      return 80;
  }
}
