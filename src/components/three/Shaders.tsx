"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CustomShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#404040") },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    varying vec2 vUv;
    void main() {
      // Create a subtle monochromatic grid/wave pattern
      float gridX = step(0.98, fraction(vUv.x * 20.0 + sin(uTime + vUv.y * 3.0) * 0.15));
      float gridY = step(0.98, fraction(vUv.y * 20.0 + cos(uTime + vUv.x * 3.0) * 0.15));
      float grid = clamp(gridX + gridY, 0.0, 1.0);
      
      vec3 finalColor = mix(vec3(0.13, 0.14, 0.16), vec3(0.25, 0.26, 0.28), grid * 0.25);
      gl_FragColor = vec4(finalColor, 0.08); // Very subtle backdrop layer
    }
    
    // Help parse fractional part in shaders
    float fraction(float val) {
      return val - floor(val);
    }
  `
};

export default function Shaders() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const uniforms = useMemo(() => {
    return {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#404040") }
    };
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} scale={[6, 6, 1]} position={[0, 0, -3]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={CustomShaderMaterial.vertexShader}
        fragmentShader={CustomShaderMaterial.fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
