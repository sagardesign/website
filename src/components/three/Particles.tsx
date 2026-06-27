"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function DriftingPoints({ count = 800 }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Memoize positions to avoid recalculating on every render
  const [positions, speeds] = useMemo(() => {
    const tempPositions = new Float32Array(count * 3);
    const tempSpeeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Spread particles across a wide space
      tempPositions[i * 3] = (Math.random() - 0.5) * 12;
      tempPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      tempPositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      
      tempSpeeds[i] = Math.random() * 0.05 + 0.02;
    }
    return [tempPositions, tempSpeeds];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Slow drift rotation
    pointsRef.current.rotation.y = time * 0.015;
    pointsRef.current.rotation.x = time * 0.008;

    // React to mouse coordinates slowly
    const targetX = state.pointer.x * 0.2;
    const targetY = state.pointer.y * 0.2;
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, targetX, 0.02);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, targetY, 0.02);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#8B5CF6"
        transparent
        opacity={0.3}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Particles() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <DriftingPoints />
      </Canvas>
    </div>
  );
}
