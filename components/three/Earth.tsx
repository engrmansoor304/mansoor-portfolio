"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";

function EarthMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouse = useMousePosition();

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += 0.003;
    meshRef.current.rotation.x +=
      (mouse.normalizedY * 0.1 - meshRef.current.rotation.x) * 0.05;
    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
  });

  return (
    <group>
      {/* Main globe */}
      <Sphere ref={meshRef} args={[2.2, 64, 64]}>
        <MeshDistortMaterial
          color="#1a237e"
          emissive="#3949ab"
          emissiveIntensity={0.4}
          distort={0.25}
          speed={1.5}
          roughness={0.4}
          metalness={0.8}
        />
      </Sphere>

      {/* Atmosphere glow layer */}
      <Sphere args={[2.42, 64, 64]}>
        <meshStandardMaterial
          color="#6366f1"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Outer atmosphere */}
      <Sphere args={[2.7, 64, 64]}>
        <meshStandardMaterial
          color="#06b6d4"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Grid lines overlay */}
      <Sphere args={[2.25, 32, 32]}>
        <meshStandardMaterial
          color="#6366f1"
          transparent
          opacity={0.12}
          wireframe
        />
      </Sphere>
    </group>
  );
}

function OrbitRing({
  radius,
  color,
  speed,
  tilt,
}: {
  radius: number;
  color: string;
  speed: number;
  tilt: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * speed;
    }
  });

  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.008, 8, 120]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

function Satellite({ orbitRadius }: { orbitRadius: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * 0.6;
      ref.current.position.x = Math.cos(t) * orbitRadius;
      ref.current.position.z = Math.sin(t) * orbitRadius;
      ref.current.position.y = Math.sin(t * 0.5) * 0.3;
    }
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.1, 0.05, 0.2]} />
      <meshStandardMaterial
        color="#06b6d4"
        emissive="#06b6d4"
        emissiveIntensity={2}
      />
    </mesh>
  );
}

export default function Earth() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 5, 10]} intensity={2} color="#ffffff" />
      <pointLight position={[-8, -5, -8]} intensity={0.8} color="#6366f1" />
      <pointLight position={[0, 8, 0]} intensity={0.5} color="#06b6d4" />

      <Stars
        radius={80}
        depth={50}
        count={2000}
        factor={3}
        saturation={0.5}
        fade
        speed={0.5}
      />

      <EarthMesh />

      <OrbitRing radius={3.2} color="#6366f1" speed={0.4} tilt={0.3} />
      <OrbitRing radius={3.8} color="#8b5cf6" speed={-0.25} tilt={1.1} />
      <OrbitRing radius={4.4} color="#06b6d4" speed={0.15} tilt={0.7} />

      <Satellite orbitRadius={3.2} />
    </Canvas>
  );
}