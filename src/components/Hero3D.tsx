// src/components/Hero3D.tsx

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Float as FloatDrei } from '@react-three/drei';
import * as THREE from 'three';

function TechCore() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.y = t * 0.15;
  });

  return (
    <FloatDrei speed={3} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]}> {/* Optimized segments */}
        <MeshDistortMaterial
          color="#6366f1"
          speed={4}
          distort={0.5}
          radius={1}
          emissive="#4f46e5"
          emissiveIntensity={0.5}
          roughness={0}
          metalness={0.8}
        />
      </Sphere>
    </FloatDrei>
  );
}

function OrbitingRing({ radius, color, rotationSpeed }: { radius: number, color: string, rotationSpeed: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * rotationSpeed;
    meshRef.current.rotation.x = t;
    meshRef.current.rotation.y = t * 1.1;
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[radius, 0.02, 16, 64]} /> {/* Optimized segments */}
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
    </mesh>
  );
}

function Particles({ count = 100 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, [count]);

  const meshRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#6366f1" transparent opacity={0.6} />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#6366f1" />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#a855f7" />
      
      <TechCore />
      <OrbitingRing radius={1.8} color="#6366f1" rotationSpeed={0.5} />
      <OrbitingRing radius={2.2} color="#a855f7" rotationSpeed={-0.3} />
      <Particles count={150} /> {/* Slightly reduced count */}
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-full">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 45 }} 
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
