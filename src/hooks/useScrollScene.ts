"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/resume";

export type SceneId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "impact"
  | "research"
  | "achievements"
  | "contact";

const sceneIds = new Set<SceneId>([
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "impact",
  "research",
  "achievements",
  "contact",
]);

export function useScrollScene(): { progress: number; scene: SceneId; sceneProgress: number } {
  const [state, setState] = useState({
    progress: 0,
    scene: "home" as SceneId,
    sceneProgress: 0,
  });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(scrollTop / max, 0), 1);

      const ids = navItems
        .map((item) => item.id)
        .filter((id): id is SceneId => sceneIds.has(id as SceneId));

      let scene: SceneId = "home";
      let sceneProgress = 0;

      for (let i = 0; i < ids.length; i++) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const mid = window.innerHeight * 0.35;
        if (rect.top <= mid && rect.bottom > mid) {
          scene = ids[i];
          const total = Math.max(rect.height, 1);
          sceneProgress = Math.min(Math.max((mid - rect.top) / total, 0), 1);
          break;
        }
      }

      setState({ progress, scene, sceneProgress });
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return state;
}
