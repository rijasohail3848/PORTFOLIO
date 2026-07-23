"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { DeviceTier } from "@/hooks/useDeviceTier";
import { particleBudget } from "@/hooks/useDeviceTier";

type ParticlesProps = {
  tier: DeviceTier;
  intensity?: number;
  converge?: number;
};

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createParticleField(count: number) {
  const rand = seeded(42 + count);
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (rand() - 0.5) * 28;
    positions[i3 + 1] = (rand() - 0.5) * 18;
    positions[i3 + 2] = (rand() - 0.5) * 24;
    velocities[i3] = (rand() - 0.5) * 0.01;
    velocities[i3 + 1] = (rand() - 0.5) * 0.01;
    velocities[i3 + 2] = (rand() - 0.5) * 0.01;
  }
  return { positions, velocities };
}

function wrap(value: number, limit: number) {
  if (value > limit) return -limit;
  if (value < -limit) return limit;
  return value;
}

export function Particles({ tier, intensity = 1, converge = 0 }: ParticlesProps) {
  const points = useRef<THREE.Points>(null);
  const count = particleBudget(tier);
  const field = useMemo(() => createParticleField(count), [count]);

  useFrame((_, delta) => {
    const mesh = points.current;
    if (!mesh) return;
    const { velocities } = field;
    const attr = mesh.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const pull = converge * 0.35;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = wrap(
        arr[i3] + velocities[i3] * intensity + (0 - arr[i3]) * pull * delta,
        16,
      );
      arr[i3 + 1] = wrap(
        arr[i3 + 1] +
          velocities[i3 + 1] * intensity +
          (0 - arr[i3 + 1]) * pull * delta,
        10,
      );
      arr[i3 + 2] = wrap(
        arr[i3 + 2] +
          velocities[i3 + 2] * intensity +
          (-2 - arr[i3 + 2]) * pull * delta * 0.5,
        14,
      );
    }
    attr.needsUpdate = true;
    mesh.rotation.y += delta * 0.02 * intensity;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[field.positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={tier === "mobile" ? 0.035 : 0.045}
        color="#67e8f9"
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
