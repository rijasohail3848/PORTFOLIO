"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";
import * as THREE from "three";
import type { DeviceTier } from "@/hooks/useDeviceTier";
import { Particles } from "./Particles";
import { NeuralConnections } from "./NeuralConnections";

type UniverseBackdropProps = {
  tier: DeviceTier;
  reducedMotion?: boolean;
  converge?: number;
};

/** Always-on cosmic layer — restored softer background look. */
export function UniverseBackdrop({
  tier,
  reducedMotion = false,
  converge = 0,
}: UniverseBackdropProps) {
  const nebulaA = useRef<THREE.Mesh>(null);
  const nebulaB = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    if (nebulaA.current) {
      nebulaA.current.rotation.z = t * 0.02;
      nebulaA.current.position.y = Math.sin(t * 0.2) * 0.15;
    }
    if (nebulaB.current) {
      nebulaB.current.rotation.z = -t * 0.015;
    }
    if (core.current) {
      core.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group>
      <Particles tier={tier} intensity={0.85} converge={converge} />

      <mesh ref={nebulaA} position={[3.4, 0.4, -4]}>
        <sphereGeometry args={[2.8, 24, 24]} />
        <meshBasicMaterial color="#0e7490" transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <mesh ref={nebulaB} position={[4.2, -1.2, -5.5]}>
        <sphereGeometry args={[2.2, 24, 24]} />
        <meshBasicMaterial color="#5b21b6" transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <mesh position={[-3.5, 1.5, -6]}>
        <sphereGeometry args={[1.8, 20, 20]} />
        <meshBasicMaterial color="#0369a1" transparent opacity={0.08} depthWrite={false} />
      </mesh>

      <Float
        speed={reducedMotion ? 0 : 0.9}
        rotationIntensity={reducedMotion ? 0 : 0.35}
        floatIntensity={reducedMotion ? 0 : 0.4}
      >
        <group ref={core} position={[3.6, -0.15, -1.8]} scale={0.55}>
          <Sphere args={[1.05, 40, 40]}>
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#0891b2"
              emissiveIntensity={0.7}
              metalness={0.85}
              roughness={0.22}
              transparent
              opacity={0.85}
            />
          </Sphere>
          <Sphere args={[1.28, 24, 24]}>
            <meshBasicMaterial
              color="#67e8f9"
              transparent
              opacity={0.08}
              side={THREE.BackSide}
            />
          </Sphere>
          <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
            <torusGeometry args={[1.75, 0.016, 10, 80]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} />
          </mesh>
          <mesh rotation={[0.5, 0.8, 0.2]}>
            <torusGeometry args={[2.05, 0.012, 10, 80]} />
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.45} />
          </mesh>
          <mesh rotation={[1.1, -0.4, 0.6]}>
            <torusGeometry args={[2.35, 0.01, 10, 64]} />
            <meshBasicMaterial color="#e879f9" transparent opacity={0.3} />
          </mesh>
          <NeuralConnections tier={tier === "desktop" ? "tablet" : tier} active />
        </group>
      </Float>

      {[
        [-2.2, 1.8, -2.5, 0.12, "#38bdf8"],
        [1.2, -1.6, -3.2, 0.09, "#a78bfa"],
        [4.8, 1.4, -2.8, 0.1, "#22d3ee"],
        [-1.4, -0.8, -4.0, 0.08, "#e879f9"],
      ].map(([x, y, z, r, color], i) => (
        <mesh key={i} position={[x as number, y as number, z as number]}>
          <sphereGeometry args={[r as number, 12, 12]} />
          <meshStandardMaterial
            color={color as string}
            emissive={color as string}
            emissiveIntensity={0.5}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}
