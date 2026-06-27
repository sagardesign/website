"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Shape({ position, args, type }: { position: [number, number, number]; args: any; type: "box" | "torus" | "cone" }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!ref.current) return;
    
    // Self rotational swing
    ref.current.rotation.x = time * 0.2 + position[0];
    ref.current.rotation.y = time * 0.35 + position[1];
    
    // Wave float
    ref.current.position.y = position[1] + Math.sin(time + position[0]) * 0.15;
  });

  return (
    <mesh ref={ref} position={position}>
      {type === "box" && <boxGeometry args={args} />}
      {type === "torus" && <torusGeometry args={args} />}
      {type === "cone" && <coneGeometry args={args} />}
      <meshBasicMaterial
        color="#BDBDBD"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

export default function FloatingShapes() {
  return (
    <group>
      <Shape position={[-2, 1.2, -1]} args={[0.6, 0.6, 0.6]} type="box" />
      <Shape position={[2, -0.8, -2]} args={[0.5, 0.18, 16, 32]} type="torus" />
      <Shape position={[-1.5, -1.5, -3]} args={[0.4, 0.8, 16]} type="cone" />
    </group>
  );
}
