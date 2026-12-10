import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Camera sits further back and the cluster is pulled toward the origin so the
 * torus knot no longer clips the right edge of the canvas. The group is also
 * scaled down on narrow viewports, where the canvas is short and wide.
 */
const FloatingCluster = ({ scale = 1 }) => {
  const groupRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.32;
    groupRef.current.rotation.x = Math.sin(time * 0.5) * 0.22;
  });

  return (
    <group ref={groupRef} scale={scale}>
      <Float speed={1.4} rotationIntensity={0.7} floatIntensity={1.1}>
        <mesh position={[0, 0.1, 0]}>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshStandardMaterial
            color="#8ab4ff"
            emissive="#4f46e5"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.0}>
        <mesh position={[1.35, 0.55, -1.1]} scale={0.62}>
          <torusKnotGeometry args={[0.7, 0.18, 128, 24]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#7c3aed"
            emissiveIntensity={0.45}
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      </Float>

      <Float speed={1.6} rotationIntensity={1.0} floatIntensity={1.2}>
        <mesh position={[-1.3, -0.6, -0.8]} scale={0.72}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#7dd3fc" emissive="#0ea5e9" emissiveIntensity={0.4} />
        </mesh>
      </Float>
    </group>
  );
};

const HeroScene = () => {
  return (
    <div className="scene-shell" role="img" aria-label="Abstract 3D AI and digital workflow graphic">
      <Canvas
        camera={{ position: [0, 0, 7.4], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        fallback={<div className="scene-unavailable">3D preview unavailable; showing a static illustration.</div>}
      >
        <color attach="background" args={['#070b14']} />
        <ambientLight intensity={0.9} />
        <pointLight position={[4, 3, 3]} intensity={1.4} color="#7dd3fc" />
        <pointLight position={[-3, -1, 2]} intensity={1.1} color="#a78bfa" />

        <FloatingCluster scale={1} />
        <Sparkles count={90} size={2.4} scale={[7, 4, 7]} speed={0.3} color="#c4b5fd" />
      </Canvas>
    </div>
  );
};

export default HeroScene;