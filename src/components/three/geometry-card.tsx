"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, RoundedBox, Environment } from "@react-three/drei";
import * as THREE from "three";

function BoxGeometry({ color, speed = 1, position = [0, 0, 0] as [number, number, number] }: {
  color: string;
  speed?: number;
  position?: [number, number, number];
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed * 0.2;
    ref.current.rotation.x = t * 0.3;
    ref.current.rotation.y = t * 0.4;
    ref.current.position.y = position[1] + Math.sin(t) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <RoundedBox ref={ref} args={[1.4, 1.4, 1.4]} radius={0.15} smoothness={4} position={position}>
        <MeshDistortMaterial
          color={color}
          roughness={0.1}
          metalness={0.95}
          distort={0.15}
          speed={3}
          envMapIntensity={1.5}
        />
      </RoundedBox>
    </Float>
  );
}

function SphereGeometry({ color, speed = 1, scale = 1, position = [0, 0, 0] as [number, number, number] }: {
  color: string;
  speed?: number;
  scale?: number;
  position?: [number, number, number];
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed * 0.3;
    ref.current.rotation.y = t * 0.5;
    ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.08;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
      <mesh ref={ref} position={position} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.05}
          metalness={1}
          distort={0.1}
          speed={2}
          envMapIntensity={2}
        />
      </mesh>
    </Float>
  );
}

interface GeometryCardProps {
  geometry?: "box" | "sphere";
  color?: string;
  speed?: number;
  scale?: number;
  className?: string;
}

export function GeometryCard({ geometry = "box", color = "#c8ff00", speed = 1, scale = 1, className = "" }: GeometryCardProps) {
  return (
    <div className={className} style={{ width: "100%", aspectRatio: "1", borderRadius: "16px", overflow: "hidden" }}>
      <Canvas camera={{ position: [0, 0, 3.5], fov: 40 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={1} color={color} />
        <pointLight position={[-3, -2, 2]} intensity={0.5} color="#7b61ff" />
        {geometry === "box" ? (
          <BoxGeometry color={color} speed={speed} />
        ) : (
          <SphereGeometry color={color} speed={speed} scale={scale} />
        )}
      </Canvas>
    </div>
  );
}
