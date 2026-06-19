'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import { Suspense, useRef, useMemo } from 'react';
import * as THREE from 'three';

const techLabels = [
  'Caterpillar', 'Liebherr', 'Tadano', 'Komatsu', 'JCB',
  'Volvo', 'Duqm Hub', 'Sohar Port', 'Muscat HQ', 'Salalah',
  'Reliability', 'Operational Discipline',
];

/* ===== ORBITING LABEL ===== */
function OrbitLabel({ label, index, total }: { label: string; index: number; total: number }) {
  const meshRef = useRef<THREE.Group>(null!);
  const angle = (index / total) * Math.PI * 2;
  const radius = 3;

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime * 0.15;
    const currentAngle = angle + time;
    meshRef.current.position.x = Math.cos(currentAngle) * radius;
    meshRef.current.position.z = Math.sin(currentAngle) * radius;
    meshRef.current.position.y = Math.sin(currentAngle * 2 + index) * 0.4;
    // Always face camera
    meshRef.current.lookAt(state.camera.position);
  });

  return (
    <group ref={meshRef}>
      <Float speed={2} rotationIntensity={0} floatIntensity={0.3}>
        <Text
          fontSize={0.22}
          color="#94A3B8"
          anchorX="center"
          anchorY="middle"
          font="/fonts/Inter-Medium.woff"
        >
          {label}
          <meshStandardMaterial
            color="#94A3B8"
            emissive="#F47920"
            emissiveIntensity={0.3}
            transparent
            opacity={0.9}
          />
        </Text>
        {/* Small glow sphere behind text */}
        <mesh position={[0, 0, -0.1]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#F47920"
            emissive="#F47920"
            emissiveIntensity={1}
            transparent
            opacity={0.4}
          />
        </mesh>
      </Float>
    </group>
  );
}

/* ===== ORBITAL RINGS ===== */
function OrbitalRings() {
  const ringRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.03;
  });

  return (
    <group ref={ringRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3, 0.005, 16, 100]} />
        <meshStandardMaterial
          color="#F47920"
          transparent
          opacity={0.2}
          emissive="#F47920"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[2.5, 0.004, 16, 100]} />
        <meshStandardMaterial
          color="#FFB300"
          transparent
          opacity={0.15}
          emissive="#FFB300"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

/* ===== CENTER SPHERE ===== */
function CenterSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!meshRef.current) return;
    const scale = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial
        color="#F47920"
        emissive="#F47920"
        emissiveIntensity={0.8}
        transparent
        opacity={0.6}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

/* ===== SCENE CONTENT ===== */
function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#F47920" />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#FFB300" />

      <CenterSphere />
      <OrbitalRings />

      {techLabels.map((label, i) => (
        <OrbitLabel key={label} label={label} index={i} total={techLabels.length} />
      ))}
    </>
  );
}

/* ===== MAIN EXPORT ===== */
export default function TechOrbit() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 2, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
