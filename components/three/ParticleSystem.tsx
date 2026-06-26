"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";

interface ParticleProps {
  count?: number;
  color?: string;
  size?: number;
}

function Particles({ count = 1200, color = "#6366f1", size = 0.05 }: ParticleProps) {
  const mesh = useRef<THREE.Points>(null);
  const mouse = useMousePosition();

  const [positions, velocities] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Sphere distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 6;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }

    return [positions, velocities];
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;

    mesh.current.rotation.y =
      state.clock.elapsedTime * 0.05 + mouse.normalizedX * 0.2;
    mesh.current.rotation.x =
      mouse.normalizedY * 0.15 + Math.sin(state.clock.elapsedTime * 0.1) * 0.1;

    // Subtle breathing effect
    const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.03;
    mesh.current.scale.setScalar(scale);
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function MultiColorParticles() {
  return (
    <>
      <Particles count={800} color="#6366f1" size={0.06} />
      <Particles count={400} color="#8b5cf6" size={0.04} />
      <Particles count={300} color="#06b6d4" size={0.035} />
    </>
  );
}

export default function ParticleSystem() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} color="#6366f1" intensity={2} />
      <MultiColorParticles />
    </Canvas>
  );
}