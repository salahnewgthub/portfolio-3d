import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

const FloatingCluster = () => {
  const groupRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y = time * 0.45;
    groupRef.current.rotation.x = Math.sin(time * 0.6) * 0.4;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.6}>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial
            color="#8ab4ff"
            emissive="#4f46e5"
            emissiveIntensity={0.55}
            metalness={0.9}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.1} rotationIntensity={1.1} floatIntensity={1.4}>
        <mesh position={[2.2, 0.8, -1.5]}>
          <torusKnotGeometry args={[0.7, 0.18, 160, 28]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#7c3aed"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      </Float>

      <Float speed={1.9} rotationIntensity={1.5} floatIntensity={1.8}>
        <mesh position={[-2, -0.8, -1.2]}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#7dd3fc" emissive="#0ea5e9" emissiveIntensity={0.45} />
        </mesh>
      </Float>
    </group>
  );
};

const SceneFallback = () => (
  <div className="scene-fallback" aria-hidden="true">
    <span />
    <span />
    <span />
  </div>
);

const HeroScene = () => {
  return (
    <div className="scene-shell" role="img" aria-label="Abstract 3D AI and digital workflow graphic">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        fallback={<div className="scene-unavailable">3D preview unavailable; showing a static illustration.</div>}
      >
        <color attach="background" args={['#070b14']} />
        <ambientLight intensity={0.9} />
        <pointLight position={[4, 3, 3]} intensity={1.5} color="#7dd3fc" />
        <pointLight position={[-3, -1, 2]} intensity={1.2} color="#a78bfa" />

        <FloatingCluster />
        <Sparkles count={120} size={3} scale={[8, 4, 8]} speed={0.35} color="#c4b5fd" />
      </Canvas>
      <SceneFallback />
    </div>
  );
};

export default HeroScene;
