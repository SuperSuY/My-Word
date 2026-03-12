"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

export default function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group position={[8, 2, -10]}>
      <Sphere ref={meshRef} args={[3, 64, 64]}>
        <meshStandardMaterial
          color="#1a1a2e"
          emissive="#00d4ff"
          emissiveIntensity={0.1}
          metalness={0.8}
          roughness={0.2}
        />
      </Sphere>
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
    </group>
  );
}
