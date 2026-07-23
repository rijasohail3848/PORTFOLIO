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

export type ScrollSnapshot = {
  progress: number;
  scene: SceneId;
  sceneProgress: number;
};

/** Mutable scroll state read by the WebGL loop — no React re-renders on scroll. */
export const scrollStore: ScrollSnapshot = {
  progress: 0,
  scene: "home",
  sceneProgress: 0,
};

const sceneIds = new Set<string>([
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

let started = false;
let raf = 0;

function compute() {
  if (typeof window === "undefined") return;

  const scrollTop = window.scrollY;
  const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  scrollStore.progress = Math.min(Math.max(scrollTop / max, 0), 1);

  const ids = navItems
    .map((item) => item.id)
    .filter((id): id is SceneId => sceneIds.has(id));

  let scene: SceneId = "home";
  let sceneProgress = 0;
  const mid = window.innerHeight * 0.35;

  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= mid && rect.bottom > mid) {
      scene = id;
      sceneProgress = Math.min(Math.max((mid - rect.top) / Math.max(rect.height, 1), 0), 1);
      break;
    }
  }

  scrollStore.scene = scene;
  scrollStore.sceneProgress = sceneProgress;
}

function onScroll() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(compute);
}

/** Start once from the canvas / app shell. Safe to call repeatedly. */
export function ensureScrollTracking() {
  if (typeof window === "undefined" || started) return;
  started = true;
  compute();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

export function stopScrollTracking() {
  if (!started) return;
  started = false;
  cancelAnimationFrame(raf);
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
}
