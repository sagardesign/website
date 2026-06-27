"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function SplineScene() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.2;
      meshRef.current.rotation.x = time * 0.15;
    }
  });

  return (
    <group scale={[1.1, 1.1, 1.1]}>
      {/* 3D Wireframe Octahedron representing Spline object */}
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial
          color="#BDBDBD"
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}
