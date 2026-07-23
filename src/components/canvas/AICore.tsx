"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { heroTechRing } from "@/data/resume";

type AICoreProps = {
  scale?: number;
  showRings?: boolean;
  reducedMotion?: boolean;
};

export function AICore({
  scale = 1,
  showRings = true,
  reducedMotion = false,
}: AICoreProps) {
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Group>(null);
  const ringC = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    if (core.current) {
      core.current.rotation.y = t * 0.25;
      core.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.35;
    if (ringB.current) ringB.current.rotation.x = t * 0.28;
    if (ringC.current) ringC.current.rotation.y = -t * 0.22;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.2}
      rotationIntensity={reducedMotion ? 0 : 0.35}
      floatIntensity={reducedMotion ? 0 : 0.5}
    >
      <group scale={scale}>
        <Sphere args={[1.05, 48, 48]} ref={core}>
          <meshStandardMaterial
            color="#0ea5e9"
            emissive="#0891b2"
            emissiveIntensity={0.55}
            metalness={0.85}
            roughness={0.22}
            transparent
            opacity={0.92}
          />
        </Sphere>
        <Sphere args={[1.25, 32, 32]}>
          <meshBasicMaterial
            color="#67e8f9"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
          />
        </Sphere>

        {showRings ? (
          <>
            <group ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
              <mesh>
                <torusGeometry args={[1.85, 0.018, 12, 96]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
              </mesh>
            </group>
            <group ref={ringB} rotation={[0.4, 0.6, 0.2]}>
              <mesh>
                <torusGeometry args={[2.15, 0.014, 12, 96]} />
                <meshBasicMaterial color="#a78bfa" transparent opacity={0.55} />
              </mesh>
            </group>
            <group ref={ringC} rotation={[1.1, -0.3, 0.5]}>
              <mesh>
                <torusGeometry args={[2.45, 0.012, 12, 80]} />
                <meshBasicMaterial color="#e879f9" transparent opacity={0.35} />
              </mesh>
              {heroTechRing.slice(0, 6).map((label, i) => {
                const a = (i / 6) * Math.PI * 2;
                return (
                  <mesh
                    key={label}
                    position={[Math.cos(a) * 2.45, Math.sin(a) * 2.45, 0]}
                  >
                    <sphereGeometry args={[0.06, 12, 12]} />
                    <meshStandardMaterial
                      color="#67e8f9"
                      emissive="#22d3ee"
                      emissiveIntensity={0.8}
                    />
                  </mesh>
                );
              })}
            </group>
          </>
        ) : null}
      </group>
    </Float>
  );
}
