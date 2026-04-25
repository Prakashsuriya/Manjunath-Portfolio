import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Stars } from '@react-three/drei';

function Particles() {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group ref={ref} rotation={[0, 0, Math.PI / 4]}>
      <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
}

function FloatingShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={[2, 1, -5]}>
        <mesh>
          <torusKnotGeometry args={[0.8, 0.2, 100, 16]} />
          <meshStandardMaterial color="#E85D26" wireframe />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5} position={[-3, -2, -6]}>
        <mesh>
          <octahedronGeometry args={[1]} />
          <meshStandardMaterial color="#D5D0C8" wireframe />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={1} floatIntensity={2} position={[4, -3, -4]}>
        <Sphere args={[0.6, 16, 16]}>
          <meshStandardMaterial color="#E85D26" wireframe />
        </Sphere>
      </Float>
    </>
  );
}

export default function Scene() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, background: '#1C1C1E', pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        <Particles />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
