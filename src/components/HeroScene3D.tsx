"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function CyberCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.22;
      outerRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.35;
      innerRef.current.rotation.z += delta * 0.15;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.3;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.25;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.4) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <group>
        {/* Outer wireframe icosahedron */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#4f46e5"
            wireframe
            emissive="#4338ca"
            emissiveIntensity={0.25}
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Inner distorted metallic core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.05, 4]} />
          <MeshDistortMaterial
            color="#2563eb"
            emissive="#1d4ed8"
            emissiveIntensity={0.25}
            roughness={0.18}
            metalness={0.8}
            distort={0.28}
            speed={2}
          />
        </mesh>

        {/* Orbiting energy rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.25, 0.016, 16, 100]} />
          <meshStandardMaterial
            color="#4f46e5"
            emissive="#4f46e5"
            emissiveIntensity={0.35}
            transparent
            opacity={0.6}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[2.55, 0.012, 16, 100]} />
          <meshStandardMaterial
            color="#64748b"
            emissive="#475569"
            emissiveIntensity={0.2}
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingNodes() {
  const count = 40;
  const positions = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < count; i++) {
      const r = 3.2 + ((i * 17) % 10) * 0.25;
      const theta = (i / count) * Math.PI * 2;
      const phi = ((i * 7) % 10) * 0.3 - 1.5;
      pts.push([
        r * Math.cos(theta) * Math.cos(phi),
        r * Math.sin(phi),
        r * Math.sin(theta) * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {positions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#4f46e5" : "#2563eb"}
            emissive={idx % 2 === 0 ? "#4f46e5" : "#2563eb"}
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene3D() {
  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.85} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#6366f1" />
        <CyberCore />
        <FloatingNodes />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}
