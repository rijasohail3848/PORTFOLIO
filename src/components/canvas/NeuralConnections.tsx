"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import type { DeviceTier } from "@/hooks/useDeviceTier";

type NeuralConnectionsProps = {
  tier: DeviceTier;
  active?: boolean;
};

export function NeuralConnections({ tier, active = true }: NeuralConnectionsProps) {
  const group = useRef<THREE.Group>(null);
  const count = tier === "desktop" ? 28 : tier === "tablet" ? 16 : 8;

  const curves = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      const start = new THREE.Vector3(
        Math.cos(a) * 3.2,
        Math.sin(a * 1.3) * 1.4,
        Math.sin(a) * 3.2,
      );
      const mid = new THREE.Vector3(
        Math.cos(a + 0.8) * 1.4,
        Math.sin(a) * 0.6,
        Math.sin(a + 0.8) * 1.4,
      );
      const end = new THREE.Vector3(0, 0, 0);
      return new THREE.QuadraticBezierCurve3(start, mid, end).getPoints(24);
    });
  }, [count]);

  useFrame(({ clock }) => {
    if (!group.current || !active) return;
    group.current.rotation.y = clock.elapsedTime * 0.08;
  });

  return (
    <group ref={group}>
      {curves.map((points, i) => (
        <Line
          key={i}
          points={points}
          color={i % 2 === 0 ? "#22d3ee" : "#a78bfa"}
          transparent
          opacity={0.28}
          lineWidth={1}
        />
      ))}
    </group>
  );
}
