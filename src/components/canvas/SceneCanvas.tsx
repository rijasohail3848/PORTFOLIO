"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ExperienceScene, useMouseParallax } from "./ExperienceScene";
import { UniverseFallback } from "./UniverseFallback";
import type { DeviceTier } from "@/hooks/useDeviceTier";
import { usePageVisible } from "@/hooks/usePageVisible";
import { ensureScrollTracking } from "@/lib/scroll-store";

type SceneCanvasProps = {
  tier: DeviceTier;
  reducedMotion: boolean;
  onProgress?: (value: number) => void;
  onReady?: () => void;
};

export function SceneCanvas({
  tier,
  reducedMotion,
  onProgress,
  onReady,
}: SceneCanvasProps) {
  const visible = usePageVisible();
  const useLite = tier === "mobile";
  const mouse = useMouseParallax(!reducedMotion && !useLite);
  const readyOnce = useRef(false);

  useEffect(() => {
    ensureScrollTracking();
    onProgress?.(0.3);

    if (useLite) {
      const t = window.setTimeout(() => {
        onProgress?.(1);
        if (!readyOnce.current) {
          readyOnce.current = true;
          onReady?.();
        }
      }, 0);
      return () => window.clearTimeout(t);
    }
  }, [useLite, onProgress, onReady]);

  if (useLite) {
    return <UniverseFallback denser />;
  }

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <UniverseFallback />
      <Canvas
        className="!absolute inset-0"
        dpr={tier === "desktop" ? [1, 1.6] : [1, 1.25]}
        gl={{
          antialias: tier === "desktop",
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
        camera={{ position: [0.15, 0.35, 7.6], fov: 45, near: 0.1, far: 60 }}
        frameloop={visible ? "always" : "never"}
        onCreated={({ gl }) => {
          gl.setClearColor(0x020617, 0);
          onProgress?.(1);
          if (!readyOnce.current) {
            readyOnce.current = true;
            onReady?.();
          }
        }}
      >
        <Suspense fallback={null}>
          <ExperienceScene mouse={mouse} tier={tier} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default SceneCanvas;
