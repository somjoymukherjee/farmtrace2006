import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface FarmToCityHeroProps {
  activeSection?: number;
}

export const FarmToCityHeroScene: React.FC<FarmToCityHeroProps> = ({ activeSection = 1 }) => {
  const cargoTruckRef = useRef<THREE.Group>(null);
  const routeLineRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Animate Cargo Pod traveling along farm-to-city route
    if (cargoTruckRef.current) {
      const routeProgress = (t * 0.4) % 1;
      const startX = -6;
      const endX = 6;
      cargoTruckRef.current.position.x = startX + (endX - startX) * routeProgress;
      cargoTruckRef.current.position.y = Math.sin(t * 3) * 0.08 + 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 15, 8]} intensity={1.2} color="#ffffff" castShadow />
      <pointLight position={[-6, 4, 2]} intensity={1.5} color="#10B981" />
      <pointLight position={[6, 4, 2]} intensity={1.5} color="#38BDF8" />

      {/* Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[24, 12]} />
        <meshStandardMaterial color="#0B150F" roughness={0.9} />
      </mesh>

      {/* Glowing Farm-to-City Route Path */}
      <mesh ref={routeLineRef} position={[0, -0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 0.4]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.6} />
      </mesh>

      {/* 🌾 FARM NODE (Left: x = -6) */}
      <group position={[-6, 0, 0]}>
        {/* Farm Barn / Barn Pod */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[1.8, 1.4, 1.8]} />
          <meshStandardMaterial color="#15803D" roughness={0.3} metalness={0.2} />
        </mesh>
        {/* Roof */}
        <mesh position={[0, 1.8, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.5, 0.8, 4]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
        {/* Crop Fields */}
        {[-0.8, 0, 0.8].map((offset, i) => (
          <mesh key={i} position={[offset, 0.1, 1.5]}>
            <cylinderGeometry args={[0.3, 0.4, 0.3, 8]} />
            <meshStandardMaterial color="#4ADE80" />
          </mesh>
        ))}
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <Text position={[0, 2.6, 0]} fontSize={0.45} color="#10B981" anchorX="center" anchorY="middle">
            🌾 FARM (ORIGIN)
          </Text>
        </Float>
      </group>

      {/* 📦 COLLECTION HUB (Middle Left: x = -2) */}
      <group position={[-2, 0, 0]}>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.4, 1.2, 1.4]} />
          <meshStandardMaterial color="#92400E" roughness={0.4} />
        </mesh>
        <Text position={[0, 1.8, 0]} fontSize={0.35} color="#F59E0B" anchorX="center" anchorY="middle">
          📦 COLLECTION HUB
        </Text>
      </group>

      {/* 🏢 CITY DISTRIBUTION HUB (Middle Right: x = 2) */}
      <group position={[2, 0, 0]}>
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[1.6, 1.8, 1.6]} />
          <meshStandardMaterial color="#1E293B" metalness={0.5} roughness={0.2} />
        </mesh>
        <Text position={[0, 2.3, 0]} fontSize={0.35} color="#38BDF8" anchorX="center" anchorY="middle">
          🏢 CITY HUB
        </Text>
      </group>

      {/* 🏙️ CITY CUSTOMERS (Right: x = 6) */}
      <group position={[6, 0, 0]}>
        {/* City Skyline Buildings */}
        {[-0.7, 0, 0.7].map((xOff, i) => (
          <mesh key={i} position={[xOff, 1.2 + i * 0.3, 0]}>
            <boxGeometry args={[0.6, 2.2 + i * 0.6, 0.8]} />
            <meshStandardMaterial color="#0284C7" roughness={0.1} metalness={0.8} />
          </mesh>
        ))}
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <Text position={[0, 3.0, 0]} fontSize={0.45} color="#38BDF8" anchorX="center" anchorY="middle">
            🏙️ CITY CUSTOMER
          </Text>
        </Float>
      </group>

      {/* 🚚 ANIMATED BATCH CARGO TRUCK */}
      <group ref={cargoTruckRef} position={[-6, 0.5, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.9, 0.6, 0.6]} />
          <meshStandardMaterial color="#10B981" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Glowing ZK Batch Pod on top */}
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <MeshWobbleMaterial color="#6EE7B7" factor={0.4} speed={2} />
        </mesh>
      </group>
    </>
  );
};
