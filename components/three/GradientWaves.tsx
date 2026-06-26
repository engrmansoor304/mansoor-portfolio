"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WaveMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometryRef = useRef<THREE.PlaneGeometry>(null);

  const { positions, originalY } = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(20, 20, 60, 60);
    const positions = geometry.attributes.position as THREE.BufferAttribute;
    const originalY = new Float32Array(positions.count);

    for (let i = 0; i < positions.count; i++) {
      originalY[i] = positions.getY(i);
    }

    return { positions, originalY };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const wave =
        Math.sin(x * 0.5 + time * 0.8) * 0.4 +
        Math.sin(z * 0.4 + time * 0.6) * 0.3 +
        Math.sin((x + z) * 0.3 + time * 0.5) * 0.2;
      positions.setY(i, originalY[i] + wave);
    }

    positions.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -3, 0]}>
      <planeGeometry ref={geometryRef} args={[20, 20, 60, 60]} />
      <meshStandardMaterial
        color="#6366f1"
        emissive="#6366f1"
        emissiveIntensity={0.3}
        wireframe
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}

function SecondWave() {
  const meshRef = useRef<THREE.Mesh>(null);
  const posRef = useRef<THREE.BufferAttribute | null>(null);
  const origY = useRef<Float32Array | null>(null);

  useMemo(() => {
    const geometry = new THREE.PlaneGeometry(20, 20, 40, 40);
    const positions = geometry.attributes.position as THREE.BufferAttribute;
    const originalY = new Float32Array(positions.count);
    for (let i = 0; i < positions.count; i++) {
      originalY[i] = positions.getY(i);
    }
    posRef.current = positions;
    origY.current = originalY;
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !posRef.current || !origY.current) return;
    const time = state.clock.elapsedTime + 2;
    for (let i = 0; i < posRef.current.count; i++) {
      const x = posRef.current.getX(i);
      const z = posRef.current.getZ(i);
      const wave =
        Math.sin(x * 0.6 + time * 0.7) * 0.3 +
        Math.sin(z * 0.5 + time * 0.5) * 0.25;
      posRef.current.setY(i, origY.current[i] + wave);
    }
    posRef.current.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -4, -3]}>
      <planeGeometry args={[20, 20, 40, 40]} />
      <meshStandardMaterial
        color="#8b5cf6"
        emissive="#8b5cf6"
        emissiveIntensity={0.2}
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

export default function GradientWaves() {
  return (
    <Canvas
      camera={{ position: [0, 4, 10], fov: 55 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 0]} color="#6366f1" intensity={2} />
      <pointLight position={[5, 3, 5]} color="#06b6d4" intensity={1} />
      <WaveMesh />
      <SecondWave />
    </Canvas>
  );
}