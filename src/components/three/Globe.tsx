"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { useTheme } from "../layout/Theme";

export default function Globe() {
  const globeRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const { theme } = useTheme();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = time * 0.1;
      globeRef.current.rotation.x = time * 0.05;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = time * 0.1;
      wireRef.current.rotation.x = time * 0.05;
    }
  });

  const wireColor = theme === "dark" ? "#FFFFFF" : "#000000";
  const pointsColor = theme === "dark" ? "#FFFFFF" : "#000000";
  const wireOpacity = theme === "dark" ? 0.15 : 0.22;
  const pointsOpacity = theme === "dark" ? 0.35 : 0.55;

  return (
    <group scale={[1.2, 1.2, 1.2]}>
      {/* Outer wireframe sphere */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial
          color={wireColor}
          wireframe
          transparent
          opacity={wireOpacity}
        />
      </mesh>

      {/* Internal floating network points */}
      <points ref={globeRef as any}>
        <sphereGeometry args={[1.51, 16, 16]} />
        <pointsMaterial
          color={pointsColor}
          size={0.04}
          transparent
          opacity={pointsOpacity}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
