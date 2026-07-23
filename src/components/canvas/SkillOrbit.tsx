"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { skillCategories } from "@/data/resume";

type SkillOrbitProps = {
  active?: boolean;
  reducedMotion?: boolean;
};

export function SkillOrbit({ active = true, reducedMotion = false }: SkillOrbitProps) {
  const group = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return skillCategories.map((category, i) => {
      const a = (i / skillCategories.length) * Math.PI * 2;
      return {
        id: category.id,
        position: [
          Math.cos(a) * 3.4,
          Math.sin(a * 1.5) * 0.9,
          Math.sin(a) * 3.4,
        ] as [number, number, number],
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion || !active) return;
    group.current.rotation.y += delta * 0.12;
  });

  if (!active) return null;

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#0e7490"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>
      {nodes.map((node, i) => (
        <group key={node.id} position={node.position}>
          <mesh>
            <icosahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#38bdf8" : "#a78bfa"}
              emissive={i % 2 === 0 ? "#0284c7" : "#6d28d9"}
              emissiveIntensity={0.45}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
          <Line
            points={[
              [0, 0, 0],
              [-node.position[0], -node.position[1], -node.position[2]],
            ]}
            color="#67e8f9"
            transparent
            opacity={0.25}
            lineWidth={1}
          />
        </group>
      ))}
    </group>
  );
}
