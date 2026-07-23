"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

type ContactNetworkProps = {
  visible?: boolean;
  reducedMotion?: boolean;
};

export function ContactNetwork({
  visible = true,
  reducedMotion = false,
}: ContactNetworkProps) {
  const group = useRef<THREE.Group>(null);
  const count = 18;

  const nodes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 2.2, Math.sin(a * 2) * 0.9, Math.sin(a) * 2.2);
    });
  }, []);

  const segments = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    for (let i = 0; i < nodes.length; i++) {
      const next = nodes[(i + 1) % nodes.length];
      lines.push([nodes[i], next]);
      lines.push([nodes[i], new THREE.Vector3(0, 0, 0)]);
    }
    return lines;
  }, [nodes]);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion || !visible) return;
    group.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={group} visible={visible}>
      <mesh>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#22d3ee"
          emissiveIntensity={0.8}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      {nodes.map((node, i) => (
        <mesh key={i} position={node.toArray() as [number, number, number]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshBasicMaterial color="#a5f3fc" />
        </mesh>
      ))}
      {segments.map((points, i) => (
        <Line
          key={i}
          points={points}
          color="#22d3ee"
          transparent
          opacity={0.35}
          lineWidth={1}
        />
      ))}
    </group>
  );
}
