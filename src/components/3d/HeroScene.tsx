'use client';

import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { PointMaterial, Points, useGLTF, Environment } from '@react-three/drei';
import { Suspense, useRef, useMemo } from 'react';
import * as THREE from 'three';

/* ===== EXCAVATOR MODEL ===== */
function ExcavatorModel() {
  const groupRef = useRef<THREE.Group>(null!);
  let model: THREE.Group | null = null;
  
  try {
    const gltf = useGLTF('/models/excavator.glb');
    model = gltf.scene;
  } catch {
    // Fallback if model fails to load
    model = null;
  }

  useFrame((state) => {
    if (!groupRef.current) return;
    // Slow gentle rotation
    groupRef.current.rotation.y += 0.001;
    // Mouse-responsive tilt
    const tx = state.pointer.x * 0.08;
    const ty = state.pointer.y * 0.04;
    groupRef.current.rotation.y += (tx - groupRef.current.rotation.y) * 0.005;
    groupRef.current.rotation.x += (ty - groupRef.current.rotation.x) * 0.005;
  });

  if (!model) return <FallbackCloud />;

  return (
    <group ref={groupRef} position={[1.5, -1.2, 0]} rotation={[0, -0.6, 0]} scale={0.018}>
      <primitive object={model} />
    </group>
  );
}

/* ===== FALLBACK CLOUD (if GLB fails) ===== */
function FallbackCloud() {
  const groupRef = useRef<THREE.Group>(null!);

  const spheres = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 3 + 1.5,
        (Math.random() - 0.5) * 2 - 0.5,
        (Math.random() - 0.5) * 2,
      ] as [number, number, number],
      scale: 0.4 + Math.random() * 0.8,
      opacity: 0.03 + Math.random() * 0.05,
      key: i,
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += 0.0006;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.4) * 0.02;
    groupRef.current.scale.setScalar(pulse);
  });

  return (
    <group ref={groupRef}>
      {spheres.map((s) => (
        <mesh key={s.key} position={s.position} scale={s.scale}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color="#F47920"
            transparent
            opacity={s.opacity}
            roughness={0.9}
            metalness={0.1}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ===== FLOATING PARTICLES ===== */
function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const arr = new Float32Array(1500 * 3);
    for (let i = 0; i < 1500; i++) {
      const r = 5 * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.008) * 0.08;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#FFAE33"
        size={0.012}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  );
}

/* ===== LIGHTS ===== */
function Lights() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[8, 6, 4]} intensity={1.5} color="#F47920" />
      <directionalLight position={[-4, 3, -2]} intensity={0.4} color="#1a1a2e" />
      <pointLight position={[2, 1, 3]} intensity={1.2} color="#FF6B00" distance={12} />
      <pointLight position={[-3, 2, 1]} intensity={0.6} color="#E15A00" distance={10} />
      <spotLight position={[0, 5, 2]} angle={0.5} penumbra={0.8} intensity={0.8} color="#FFC048" />
    </>
  );
}

/* ===== CINEMATIC CAMERA ===== */
function CinematicCamera() {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.12) * 0.4;
    camera.position.y = Math.sin(t * 0.08) * 0.15 + 0.1;
    camera.position.z = 5 + Math.sin(t * 0.1) * 0.25;
    camera.lookAt(1.2, -0.3, 0);
  });

  return null;
}

/* ===== DUST PARTICLES (site atmosphere) ===== */
function DustParticles3D() {
  const pointsRef = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const arr = new Float32Array(400 * 3);
    for (let i = 0; i < 400; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < 400; i++) {
      pos[i * 3 + 1] += 0.002;
      if (pos[i * 3 + 1] > 3) pos[i * 3 + 1] = -3;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#C4A574" size={0.018} sizeAttenuation depthWrite={false} opacity={0.35} />
    </Points>
  );
}

/* ===== ADAPTIVE PERFORMANCE ===== */
function AdaptivePerformance() {
  const { gl } = useThree();
  useFrame(() => {
    gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
  return null;
}

/* ===== MAIN SCENE ===== */
export default function HeroScene() {
  return (
    <div className="absolute inset-0" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <AdaptivePerformance />
          <CinematicCamera />
          <ExcavatorModel />
          <FloatingParticles />
          <DustParticles3D />
          <Lights />
        </Suspense>
      </Canvas>
    </div>
  );
}
