"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { experience } from "@/data/resume";

type TimelinePathProps = {
  activeIndex?: number;
  indexRef?: React.MutableRefObject<number>;
  visible?: boolean;
  reducedMotion?: boolean;
};

export function TimelinePath({
  activeIndex = 0,
  indexRef,
  visible = true,
  reducedMotion = false,
}: TimelinePathProps) {
  const group = useRef<THREE.Group>(null);
  const nodes = useRef<(THREE.Mesh | null)[]>([]);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const activeColor = useMemo(() => new THREE.Color("#22d3ee"), []);
  const idleColor = useMemo(() => new THREE.Color("#94a3b8"), []);

  const stations = useMemo(() => {
    return experience.map((job, i) => ({
      id: job.id,
      position: [0, 2.2 - i * 1.6, -i * 1.2] as [number, number, number],
    }));
  }, []);

  useFrame((_, delta) => {
    if (!group.current || !visible) return;

    if (!reducedMotion) {
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        Math.sin(performance.now() * 0.0003) * 0.08,
        2,
        delta,
      );
    }

    const idx = indexRef?.current ?? activeIndex;
    nodes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const active = i === idx;
      mat.emissiveIntensity = THREE.MathUtils.damp(
        mat.emissiveIntensity,
        active ? 0.9 : 0.2,
        6,
        delta,
      );
      mat.color.lerp(active ? activeColor : idleColor, 1 - Math.exp(-delta * 4));
      mesh.scale.setScalar(
        THREE.MathUtils.damp(mesh.scale.x, active ? 1.25 : 1, 6, delta),
      );
    });
    rings.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      const active = i === idx;
      mat.opacity = THREE.MathUtils.damp(mat.opacity, active ? 0.95 : 0.3, 6, delta);
      if (!reducedMotion && active) mesh.rotation.z += delta * 1.2;
    });
  });

  if (!visible) return null;

  return (
    <group ref={group} position={[2.8, 0.2, -1]}>
      <mesh>
        <cylinderGeometry args={[0.025, 0.025, 6.2, 12]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
      </mesh>
      {stations.map((station, i) => (
        <group key={station.id} position={station.position}>
          <mesh
            ref={(el) => {
              rings.current[i] = el;
            }}
          >
            <torusGeometry args={[0.38, 0.03, 12, 48]} />
            <meshBasicMaterial color="#67e8f9" transparent opacity={0.35} />
          </mesh>
          <mesh
            ref={(el) => {
              nodes.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#94a3b8" emissive="#0891b2" emissiveIntensity={0.25} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
