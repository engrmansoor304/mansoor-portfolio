"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CubeData {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
  speed: number;
}

function Cube({ data }: { data: CubeData }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x += 0.005 * data.speed;
      mesh.current.rotation.y += 0.008 * data.speed;
      mesh.current.position.y =
        data.position[1] + Math.sin(state.clock.elapsedTime * data.speed * 0.5) * 0.5;
    }
  });

  return (
    <mesh ref={mesh} position={data.position} scale={data.scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={data.color}
        emissive={data.color}
        emissiveIntensity={0.3}
        transparent
        opacity={0.6}
        wireframe
      />
    </mesh>
  );
}

function Cubes() {
  const cubes = useMemo<CubeData[]>(() => {
    const colors = ["#6366f1", "#8b5cf6", "#06b6d4", "#3b82f6", "#a855f7"];
    return Array.from({ length: 15 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
      ] as [number, number, number],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
      scale: 0.3 + Math.random() * 1.2,
      color: colors[i % colors.length],
      speed: 0.5 + Math.random() * 1.5,
    }));
  }, []);

  return (
    <>
      {cubes.map((cube, i) => (
        <Cube key={i} data={cube} />
      ))}
    </>
  );
}

export default function FloatingCubes() {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} color="#6366f1" intensity={2} />
      <pointLight position={[-10, -10, 0]} color="#06b6d4" intensity={1.5} />
      <Cubes />
    </Canvas>
  );
}