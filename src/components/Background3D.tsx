// src/components/Background3D.tsx

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({ position, color, speed, size, factor = 0.4, type = 'icosahedron' }: any) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
  });

  return (
    <Float speed={speed * 2} rotationIntensity={2} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        {type === 'icosahedron' && <icosahedronGeometry args={[size, 1]} />}
        {type === 'torus' && <torusKnotGeometry args={[size * 0.6, size * 0.2, 128, 32]} />}
        {type === 'octahedron' && <octahedronGeometry args={[size, 0]} />}
        <MeshDistortMaterial
          color={color}
          speed={speed * 2}
          distort={factor}
          radius={1}
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.4}
        />
      </mesh>
    </Float>
  );
}

function Rig() {
  const { camera, mouse } = useThree();
  const vec = new THREE.Vector3();
  return useFrame(() => {
    camera.position.lerp(vec.set(mouse.x * 2, mouse.y * 2, camera.position.z), 0.05);
    camera.lookAt(0, 0, 0);
  });
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 20]} fov={60} />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#a855f7" />
      
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      
      <FloatingShape position={[-15, 8, -10]} color="#6366f1" speed={0.5} size={1.5} factor={0.6} type="torus" />
      <FloatingShape position={[12, -10, -15]} color="#a855f7" speed={0.7} size={2} factor={0.5} type="icosahedron" />
      <FloatingShape position={[18, 12, -20]} color="#6366f1" speed={0.4} size={1.8} factor={0.4} type="octahedron" />
      <FloatingShape position={[-18, -15, -10]} color="#a855f7" speed={0.6} size={2.5} factor={0.3} type="torus" />
      
      <Rig />
      <fog attach="fog" args={['#030712', 10, 50]} />
    </>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-50 dark:opacity-100">
      <Canvas
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance",
          failIfMajorPerformanceCaveat: false
        }}
        dpr={[1, 1.5]} // Capped for better performance on high-DPI
        camera={{ position: [0, 0, 20], fov: 60 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
