import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface KatoriDish {
  angle: number;
  color: string;
  gloss?: number;
  accent?: string;
}

const KATORI_DISHES: KatoriDish[] = [
  { angle: 0, color: '#c45b20', gloss: 0.35, accent: '#fff4d6' }, // Paneer Butter Masala
  { angle: (Math.PI * 2) / 6, color: '#3b2416', gloss: 0.45, accent: '#f4e6c6' }, // Dal Makhani
  { angle: (Math.PI * 4) / 6, color: '#8a1e21', gloss: 0.4, accent: '#75a356' }, // Rogan Josh / Masala
  { angle: (Math.PI * 6) / 6, color: '#f3ead8', gloss: 0.5, accent: '#7fa866' }, // Raita
  { angle: (Math.PI * 8) / 6, color: '#2b5e2e', gloss: 0.25, accent: '#9fd179' }, // Palak / Mint Chutney
  { angle: (Math.PI * 10) / 6, color: '#d99a32', gloss: 0.6, accent: '#f7d87c' }, // Rasmalai / Saffron Sweet
];

function RoyalThaliModel({ paused }: { paused: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Mesh>(null);

  const brassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c9d2ce', // Hammered Silver / Kansa Pewter
        metalness: 0.88,
        roughness: 0.22,
      }),
    []
  );

  const copperMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c86842', // Warm Terracotta Copper
        metalness: 0.84,
        roughness: 0.26,
      }),
    []
  );

  const darkRimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8f472a', // Antique Burnished Bronze-Copper
        metalness: 0.9,
        roughness: 0.3,
      }),
    []
  );

  useFrame((state, delta) => {
    if (paused) return;
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
    if (lidRef.current) {
      lidRef.current.position.y = 0.72 + Math.sin(t * 1.1) * 0.05;
    }
  });

  return (
    <Float speed={paused ? 0 : 1.25} rotationIntensity={paused ? 0 : 0.14} floatIntensity={paused ? 0 : 0.28}>
      <group ref={groupRef} position={[0, -0.1, 0]}>
        {/* Main Silver-Kansa Thali Platter */}
        <mesh receiveShadow castShadow position={[0, 0, 0]} material={brassMaterial}>
          <cylinderGeometry args={[2.55, 2.38, 0.11, 72]} />
        </mesh>

        {/* Subtle Inner Peacock Emerald Velvet Base */}
        <mesh position={[0, 0.058, 0]}>
          <cylinderGeometry args={[2.22, 2.22, 0.015, 64]} />
          <meshStandardMaterial color="#0f4c45" metalness={0.28} roughness={0.65} />
        </mesh>

        {/* Raised Ornate Rim */}
        <mesh position={[0, 0.11, 0]} rotation={[Math.PI / 2, 0, 0]} material={brassMaterial}>
          <torusGeometry args={[2.46, 0.085, 20, 72]} />
        </mesh>
        <mesh position={[0, 0.165, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkRimMaterial}>
          <torusGeometry args={[2.53, 0.025, 12, 72]} />
        </mesh>

        {/* Filigree Pearl Beads around Platter Rim */}
        {Array.from({ length: 24 }).map((_, idx) => {
          const angle = (idx / 24) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 2.46, 0.19, Math.sin(angle) * 2.46]}
              material={copperMaterial}
            >
              <sphereGeometry args={[0.04, 10, 10]} />
            </mesh>
          );
        })}

        {/* Central Copper Biryani Handi */}
        <group position={[0, 0.06, 0]}>
          <mesh castShadow receiveShadow position={[0, 0.3, 0]} material={copperMaterial}>
            <cylinderGeometry args={[0.88, 0.72, 0.56, 48]} />
          </mesh>
          <mesh position={[0, 0.57, 0]} rotation={[Math.PI / 2, 0, 0]} material={brassMaterial}>
            <torusGeometry args={[0.88, 0.05, 16, 48]} />
          </mesh>
          {/* Fragrant Saffron Rice Dome */}
          <mesh position={[0, 0.56, 0]}>
            <sphereGeometry args={[0.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
            <meshStandardMaterial color="#e8b84b" roughness={0.78} metalness={0.05} />
          </mesh>
          {/* Subtle Mint Garnish */}
          <mesh position={[0, 0.74, 0]}>
            <coneGeometry args={[0.14, 0.08, 6]} />
            <meshStandardMaterial color="#2f7d64" roughness={0.7} />
          </mesh>
          {/* Gently Floating Domed Kansa Handi Lid */}
          <group ref={lidRef as unknown as React.RefObject<THREE.Group>} position={[0, 0.72, 0]}>
            <mesh castShadow position={[0, 0.18, 0]} material={brassMaterial}>
              <sphereGeometry args={[0.84, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
            <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkRimMaterial}>
              <torusGeometry args={[0.84, 0.032, 12, 48]} />
            </mesh>
            {/* Finial Knob */}
            <mesh position={[0, 1.06, 0]} material={copperMaterial}>
              <sphereGeometry args={[0.12, 18, 18]} />
            </mesh>
            <mesh position={[0, 0.96, 0]} material={darkRimMaterial}>
              <cylinderGeometry args={[0.04, 0.12, 0.12, 16]} />
            </mesh>
          </group>
        </group>

        {/* Six Surrounding Hammered Katori Bowls */}
        {KATORI_DISHES.map((dish, index) => {
          const radius = 1.56;
          const x = Math.cos(dish.angle) * radius;
          const z = Math.sin(dish.angle) * radius;
          return (
            <group key={index} position={[x, 0.06, z]}>
              <mesh castShadow receiveShadow position={[0, 0.21, 0]} material={brassMaterial}>
                <cylinderGeometry args={[0.48, 0.34, 0.4, 36]} />
              </mesh>
              <mesh position={[0, 0.41, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkRimMaterial}>
                <torusGeometry args={[0.47, 0.028, 12, 36]} />
              </mesh>
              <mesh position={[0, 0.38, 0]}>
                <cylinderGeometry args={[0.43, 0.43, 0.05, 32]} />
                <meshStandardMaterial
                  color={dish.color}
                  roughness={dish.gloss ?? 0.4}
                  metalness={0.08}
                />
              </mesh>
              {dish.accent && (
                <mesh position={[0.03, 0.415, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.16, 0.022, 8, 24]} />
                  <meshStandardMaterial color={dish.accent} roughness={0.5} />
                </mesh>
              )}
            </group>
          );
        })}

        {/* Floating Copper Spice Embers */}
        {!paused && (
          <Sparkles
            count={42}
            scale={[5.6, 2.8, 5.6]}
            size={2.6}
            speed={0.32}
            opacity={0.68}
            color="#e59772"
            position={[0, 1.15, 0]}
          />
        )}
      </group>
    </Float>
  );
}

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface RoyalThaliSceneProps {
  paused?: boolean;
  className?: string;
}

const StaticThaliFallback = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-gold/25 bg-maroon-deep/80">
    <img
      src="./images/hero-feast.jpg"
      alt="Indian catering feast displayed in handcrafted copper and kansa vessels"
      className="h-full w-full object-cover opacity-85"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#082E2A] via-transparent to-transparent" />
  </div>
);

export const RoyalThaliScene: React.FC<RoyalThaliSceneProps> = ({ paused = false, className }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <CanvasErrorBoundary fallback={<StaticThaliFallback />}>
      <div
        className={className}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        aria-label="Interactive 3D Indian Kansa & Copper Thali presentation. Drag to rotate."
      >
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 3.85, 5.45], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.55} color="#eef7f3" />
          <spotLight
            position={[4.5, 7.5, 4.5]}
            angle={0.42}
            penumbra={0.65}
            intensity={2.4}
            castShadow
            color="#fff5eb"
          />
          <pointLight position={[-4.5, 3, -3]} intensity={1.4} color="#288e7e" />
          <pointLight position={[3, 2, -4]} intensity={1.1} color="#d97a52" />
          <directionalLight position={[0, 4, 5]} intensity={0.65} color="#fbf8f1" />

          <RoyalThaliModel paused={paused || hovered} />

          <ContactShadows
            position={[0, -0.58, 0]}
            opacity={0.55}
            scale={9}
            blur={2.4}
            far={4}
            color="#000000"
          />

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 2.35}
            autoRotate={false}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};

export default RoyalThaliScene;
