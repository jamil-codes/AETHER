"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

function AnimatedTorus({ position, rotation, color, speed = 1, distort = 0.3 }: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  speed?: number;
  distort?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed * 0.3;
    meshRef.current.rotation.x = rotation[0] + t * 0.4;
    meshRef.current.rotation.y = rotation[1] + t * 0.6;
    meshRef.current.rotation.z = rotation[2] + t * 0.2;
    meshRef.current.position.x = position[0] + Math.sin(state.pointer.x * 0.5) * 0.15;
    meshRef.current.position.y = position[1] + Math.cos(state.pointer.y * 0.5) * 0.15;
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <torusGeometry args={[1, 0.35, 32, 64]} />
      <MeshDistortMaterial
        color={color}
        roughness={0.15}
        metalness={0.9}
        distort={distort}
        speed={2}
      />
    </mesh>
  );
}

function FloatingOrb({ position, color, scale = 1, speed = 1 }: {
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.3;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.3) * 0.2;
    meshRef.current.rotation.y = t * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshWobbleMaterial
          color={color}
          roughness={0.1}
          metalness={0.8}
          factor={0.4}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const count = 150;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 12;
      const y = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 8;
      const scale = Math.random() * 0.04 + 0.01;
      temp.push({ x, y, z, scale, speed: Math.random() * 0.5 + 0.2 });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const dummy = new THREE.Object3D();
    particles.forEach((p, i) => {
      const phase = t * p.speed;
      dummy.position.set(
        p.x + Math.sin(phase + i) * 0.3,
        p.y + Math.cos(phase + i * 0.5) * 0.3,
        p.z + Math.sin(phase * 0.5) * 0.2
      );
      dummy.scale.setScalar(p.scale * (1 + Math.sin(phase * 2) * 0.3));
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#c8ff00" transparent opacity={0.6} />
    </instancedMesh>
  );
}

function GlowingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.scale.setScalar(1 + Math.sin(t * 0.8) * 0.05);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -2]}>
      <sphereGeometry args={[2.5, 64, 64]} />
      <meshBasicMaterial color="#c8ff00" transparent opacity={0.03} />
    </mesh>
  );
}

function WavyPlane() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry as THREE.PlaneGeometry;
    const pos = geo.attributes.position;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const wave = Math.sin(x * 0.8 + t * 0.5) * 0.15 + Math.sin(y * 0.6 + t * 0.3) * 0.1;
      pos.setZ(i, wave);
    }
    pos.needsUpdate = true;
    meshRef.current.rotation.x = -0.8 + state.pointer.y * 0.05;
    meshRef.current.rotation.z = state.pointer.x * 0.05;
  });

  return (
    <mesh ref={meshRef} position={[0, -2.5, -1]} rotation={[-0.8, 0, 0]}>
      <planeGeometry args={[12, 12, 32, 32]} />
      <meshBasicMaterial color="#c8ff00" transparent opacity={0.04} side={THREE.DoubleSide} wireframe />
    </mesh>
  );
}

export function HeroScene() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#c8ff00" />
        <pointLight position={[-5, -3, 3]} intensity={1} color="#7b61ff" />
        <pointLight position={[0, 5, -3]} intensity={0.8} color="#00ffc8" />
        <spotLight position={[0, 8, 4]} angle={0.4} penumbra={1} intensity={1.5} color="#c8ff00" />

        {/* Main hero geometry */}
        <AnimatedTorus position={[2.2, 0.3, 0]} rotation={[0.3, 0.5, 0]} color="#c8ff00" speed={0.8} distort={0.25} />
        <AnimatedTorus position={[-2, -0.6, -1]} rotation={[-0.2, 0.8, 0.3]} color="#7b61ff" speed={0.6} distort={0.2} />

        {/* Floating orbs */}
        <FloatingOrb position={[2.8, 1.2, -2]} color="#00ffc8" scale={0.35} speed={0.7} />
        <FloatingOrb position={[-2.5, 1.5, -1.5]} color="#c8ff00" scale={0.25} speed={0.9} />
        <FloatingOrb position={[1.2, -1.8, -3]} color="#7b61ff" scale={0.2} speed={0.5} />
        <FloatingOrb position={[-1.2, 2, -2.5]} color="#00ffc8" scale={0.15} speed={1.1} />

        {/* Particle field */}
        <ParticleField />

        {/* Background glow */}
        <GlowingSphere />

        {/* Wavy wireframe plane */}
        <WavyPlane />

        {/* Sparkles */}
        <Sparkles count={40} scale={8} size={2} speed={0.3} color="#c8ff00" />

        {/* Stars background */}
        <Stars radius={50} depth={50} count={300} factor={3} saturation={0} fade speed={0.5} />
      </Canvas>
    </div>
  );
}
