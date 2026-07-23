"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { DeviceTier } from "@/hooks/useDeviceTier";
import type { SceneId } from "@/lib/scroll-store";
import { ensureScrollTracking, scrollStore } from "@/lib/scroll-store";
import { experience } from "@/data/resume";
import { UniverseBackdrop } from "./UniverseBackdrop";
import { ProfileHologram } from "./ProfileHologram";
import { SkillOrbit } from "./SkillOrbit";
import { TimelinePath } from "./TimelinePath";
import { ProjectGalaxy } from "./ProjectGalaxy";
import { AchievementStars } from "./AchievementStars";
import { ContactNetwork } from "./ContactNetwork";

export type SceneState = {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  tier: DeviceTier;
  reducedMotion: boolean;
};

const cameraTargets: Record<
  SceneId,
  { position: [number, number, number]; lookAt: [number, number, number] }
> = {
  home: { position: [0.15, 0.35, 7.6], lookAt: [2.8, 0.1, -0.2] },
  about: { position: [-0.35, 0.5, 7.2], lookAt: [2.7, 0.05, -0.2] },
  skills: { position: [-0.2, 0.85, 8], lookAt: [2.3, 0.1, -0.4] },
  experience: { position: [-0.7, 0.55, 7.5], lookAt: [2.9, 0.1, -0.3] },
  projects: { position: [0.15, 0.95, 8.1], lookAt: [2.5, 0.05, -0.8] },
  impact: { position: [0, 0.45, 7.4], lookAt: [2.7, 0.1, -0.3] },
  research: { position: [0.15, 0.55, 7.3], lookAt: [2.7, 0.05, -0.3] },
  achievements: { position: [0, 0.5, 7.3], lookAt: [2.6, 0.1, -0.3] },
  contact: { position: [0.1, 0.25, 6.9], lookAt: [2.5, 0.05, -0.2] },
};

function CameraRig({
  mouse,
  reducedMotion,
}: Pick<SceneState, "mouse" | "reducedMotion">) {
  const { camera } = useThree();
  const current = useRef(new THREE.Vector3(...cameraTargets.home.position));
  const look = useRef(new THREE.Vector3(...cameraTargets.home.lookAt));

  useFrame((_, delta) => {
    const scene = scrollStore.scene;
    const sceneProgress = scrollStore.sceneProgress;
    const target = cameraTargets[scene] ?? cameraTargets.home;
    const nextPos = new THREE.Vector3(...target.position);
    const nextLook = new THREE.Vector3(...target.lookAt);

    nextPos.z -= sceneProgress * 0.25;
    nextPos.y += sceneProgress * 0.08;

    if (!reducedMotion) {
      nextPos.x += mouse.current.x * 0.35;
      nextPos.y += mouse.current.y * 0.18;
    }

    const damp = 1 - Math.exp(-delta * 2.4);
    current.current.lerp(nextPos, damp);
    look.current.lerp(nextLook, damp);
    camera.position.copy(current.current);
    camera.lookAt(look.current);
  });

  return null;
}

function AccentLayer({
  sceneId,
  children,
}: {
  sceneId: SceneId | SceneId[];
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const targetScale = useRef(new THREE.Vector3(1, 1, 1));
  const ids = useMemo(
    () => (Array.isArray(sceneId) ? sceneId : [sceneId]),
    [sceneId],
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    const active = ids.includes(scrollStore.scene);
    const s = active ? 1 : 0.001;
    targetScale.current.set(s, s, s);
    group.current.scale.lerp(targetScale.current, 1 - Math.exp(-delta * 3.2));
    group.current.visible = group.current.scale.x > 0.04;
  });

  return <group ref={group}>{children}</group>;
}

function LiveTimeline({ reducedMotion }: { reducedMotion: boolean }) {
  const indexRef = useRef(0);

  useFrame(() => {
    if (scrollStore.scene !== "experience") return;
    indexRef.current = Math.min(
      experience.length - 1,
      Math.floor(scrollStore.sceneProgress * experience.length),
    );
  });

  return (
    <TimelinePath indexRef={indexRef} visible reducedMotion={reducedMotion} />
  );
}

export function ExperienceScene({ mouse, tier, reducedMotion }: SceneState) {
  useEffect(() => {
    ensureScrollTracking();
  }, []);

  return (
    <>
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 12, 34]} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 6, 3]} intensity={1.2} color="#e0f2fe" />
      <pointLight position={[-4, -2, 2]} intensity={1.15} color="#22d3ee" />
      <pointLight position={[4, 2, -2]} intensity={1.05} color="#a78bfa" />
      <pointLight position={[3.2, 0.4, 2]} intensity={0.7} color="#67e8f9" />

      <CameraRig mouse={mouse} reducedMotion={reducedMotion} />

      <ConvergingUniverse tier={tier} reducedMotion={reducedMotion} />

      <ProfileHologram position={[3.2, 0.1, 0.15]} reducedMotion={reducedMotion} />

      <AccentLayer sceneId="skills">
        <group position={[-1.3, 0.15, 0.35]}>
          <SkillOrbit active reducedMotion={reducedMotion} />
        </group>
      </AccentLayer>

      <AccentLayer sceneId="experience">
        <LiveTimeline reducedMotion={reducedMotion} />
      </AccentLayer>

      <AccentLayer sceneId="projects">
        <ProjectGalaxy visible reducedMotion={reducedMotion} />
      </AccentLayer>

      <AccentLayer sceneId={["achievements", "research"]}>
        <AchievementStars visible reducedMotion={reducedMotion} />
      </AccentLayer>

      <AccentLayer sceneId="contact">
        <group position={[-1.4, 0, 0.45]}>
          <ContactNetwork visible reducedMotion={reducedMotion} />
        </group>
      </AccentLayer>
    </>
  );
}

function ConvergingUniverse({
  tier,
  reducedMotion,
}: {
  tier: DeviceTier;
  reducedMotion: boolean;
}) {
  const converge = useRef(0.05);

  useFrame((_, delta) => {
    const target =
      scrollStore.scene === "contact"
        ? 0.85
        : scrollStore.scene === "home"
          ? 0.12
          : 0.05;
    converge.current += (target - converge.current) * Math.min(1, delta * 2);
  });

  return (
    <UniverseBackdrop
      tier={tier}
      reducedMotion={reducedMotion}
      converge={0.08}
    />
  );
}

export function useMouseParallax(enabled: boolean) {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  return mouse;
}
