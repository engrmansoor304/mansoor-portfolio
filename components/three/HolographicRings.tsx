"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Rings() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.x = state.clock.elapsedTime * 0.3;
      group.current.rotation.y = state.clock.elapsedTime * 0.2;
      group.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  const rings = [
    { radius: 2, tube: 0.015, color: "#6366f1", rotation: [0, 0, 0] },
    { radius: 2.8, tube: 0.012, color: "#8b5cf6", rotation: [Math.PI / 3, 0, 0] },
    { radius: 3.5, tube: 0.01, color: "#06b6d4", rotation: [0, Math.PI / 4, 0] },
    { radius: 4.2, tube: 0.008, color: "#3b82f6", rotation: [Math.PI / 6, Math.PI / 3, 0] },
  ];

  return (
    <group ref={group}>
      {rings.map((ring, i) => (
        <mesh key={i} rotation={ring.rotation as [number, number, number]}>
          <torusGeometry args={[ring.radius, ring.tube, 16, 120]} />
          <meshStandardMaterial
            color={ring.color}
            emissive={ring.color}
            emissiveIntensity={2}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HolographicRings() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#6366f1" />
      <pointLight position={[-5, -5, -5]} intensity={1.5} color="#06b6d4" />
      <Rings />
    </Canvas>
  );
}