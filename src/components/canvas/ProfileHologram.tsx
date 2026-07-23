"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { brand } from "@/data/brand";

type ProfileHologramProps = {
  position?: [number, number, number];
  reducedMotion?: boolean;
};

function useProfileTexture() {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();

    const apply = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      if (alive) setTexture(tex);
    };

    const makeFallback = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 640;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const gradient = ctx.createLinearGradient(0, 0, 512, 640);
      gradient.addColorStop(0, "#0e7490");
      gradient.addColorStop(0.55, "#172554");
      gradient.addColorStop(1, "#5b21b6");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 640);
      ctx.fillStyle = "#e0f2fe";
      ctx.font = "bold 150px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(brand.monogram, 256, 300);
      apply(new THREE.CanvasTexture(canvas));
    };

    loader.load(brand.photoPath, apply, undefined, makeFallback);
    return () => {
      alive = false;
    };
  }, []);

  return texture;
}

export function ProfileHologram({
  position = [3.15, 0.05, 0.2],
  reducedMotion = false,
}: ProfileHologramProps) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const texture = useProfileTexture();

  const material = useMemo(() => {
    if (!texture) return null;
    return new THREE.MeshStandardMaterial({
      map: texture,
      metalness: 0.2,
      roughness: 0.35,
      emissiveMap: texture,
      emissive: new THREE.Color("#67e8f9"),
      emissiveIntensity: 0.14,
    });
  }, [texture]);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.22 + Math.sin(t * 0.4) * 0.15;
      group.current.rotation.x = Math.sin(t * 0.28) * 0.1;
      group.current.rotation.z = Math.cos(t * 0.2) * 0.04;
      group.current.position.y = position[1] + Math.sin(t * 0.75) * 0.14;
    }
    if (ring.current) ring.current.rotation.z += delta * 0.65;
    if (ringB.current) ringB.current.rotation.x += delta * 0.45;
    if (ringC.current) ringC.current.rotation.y -= delta * 0.35;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.3}
      floatIntensity={reducedMotion ? 0 : 0.45}
    >
      <group ref={group} position={position}>
        <RoundedBox args={[1.55, 1.95, 0.08]} radius={0.08} smoothness={4}>
          {material ? (
            <primitive object={material} attach="material" />
          ) : (
            <meshStandardMaterial color="#0ea5e9" metalness={0.7} roughness={0.3} />
          )}
        </RoundedBox>

        <mesh position={[0, 0, -0.06]}>
          <planeGeometry args={[1.72, 2.12]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.14} />
        </mesh>

        <mesh ref={ring} rotation={[Math.PI / 2.15, 0.15, 0]}>
          <torusGeometry args={[1.38, 0.018, 12, 96]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.7} />
        </mesh>
        <mesh ref={ringB} rotation={[0.45, 0.55, 0.25]}>
          <torusGeometry args={[1.58, 0.012, 12, 96]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.5} />
        </mesh>
        <mesh ref={ringC} rotation={[1.2, -0.3, 0.5]}>
          <torusGeometry args={[1.75, 0.01, 12, 80]} />
          <meshBasicMaterial color="#e879f9" transparent opacity={0.35} />
        </mesh>

        <mesh position={[0, 0, -0.45]}>
          <sphereGeometry args={[1.15, 24, 24]} />
          <meshBasicMaterial color="#0891b2" transparent opacity={0.16} depthWrite={false} />
        </mesh>
      </group>
    </Float>
  );
}
