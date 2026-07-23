"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "@/data/resume";

type ProjectGalaxyProps = {
  visible?: boolean;
  reducedMotion?: boolean;
};

export function ProjectGalaxy({
  visible = true,
  reducedMotion = false,
}: ProjectGalaxyProps) {
  const group = useRef<THREE.Group>(null);

  const planets = useMemo(() => {
    return projects.slice(0, 8).map((project, i) => {
      const a = (i / 8) * Math.PI * 2;
      const radius = 3.6 + (i % 3) * 0.35;
      return {
        id: project.id,
        position: [
          Math.cos(a) * radius,
          Math.sin(a * 2) * 0.9,
          Math.sin(a) * radius - 1,
        ] as [number, number, number],
        color: i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#a78bfa" : "#38bdf8",
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion || !visible) return;
    group.current.rotation.y += delta * 0.08;
  });

  if (!visible) return null;

  return (
    <group ref={group} position={[0, 0, -2]}>
      {planets.map((planet) => (
        <group key={planet.id} position={planet.position}>
          <mesh>
            <dodecahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial
              color={planet.color}
              emissive={planet.color}
              emissiveIntensity={0.35}
              metalness={0.75}
              roughness={0.28}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
