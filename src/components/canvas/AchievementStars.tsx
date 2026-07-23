"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { achievements } from "@/data/resume";

type AchievementStarsProps = {
  visible?: boolean;
  reducedMotion?: boolean;
};

export function AchievementStars({
  visible = true,
  reducedMotion = false,
}: AchievementStarsProps) {
  const group = useRef<THREE.Group>(null);

  const stars = useMemo(() => {
    return achievements.map((_, i) => {
      const a = (i / achievements.length) * Math.PI * 2;
      return {
        position: [
          Math.cos(a) * 2.8,
          Math.sin(a * 1.7) * 1.4,
          Math.sin(a) * 2.2,
        ] as [number, number, number],
      };
    });
  }, []);

  useFrame(({ clock }) => {
    if (!group.current || reducedMotion || !visible) return;
    group.current.rotation.y = clock.elapsedTime * 0.1;
  });

  return (
    <group ref={group} visible={visible}>
      {stars.map((star, i) => (
        <mesh key={i} position={star.position}>
          <octahedronGeometry args={[0.12, 0]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive="#67e8f9"
            emissiveIntensity={0.9}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
