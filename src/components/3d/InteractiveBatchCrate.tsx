import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';

interface InteractiveBatchCrateProps {
  batchCode?: string;
  productName?: string;
  quantityKg?: number;
  harvestDate?: string;
  isVerified?: boolean;
}

export const InteractiveBatchCrate: React.FC<InteractiveBatchCrateProps> = ({
  batchCode = 'FT-2026-00124',
  productName = 'Vine Tomatoes',
  quantityKg = 320,
  harvestDate = '24 Aug 2026',
  isVerified = true
}) => {
  const crateRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<boolean>(false);
  const [clicked, setClicked] = useState<boolean>(false);

  useFrame((_, delta) => {
    if (crateRef.current) {
      crateRef.current.rotation.y += delta * (hovered ? 1.5 : 0.4);
    }
  });

  return (
    <group
      ref={crateRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(!clicked)}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color={isVerified ? '#10B981' : '#F59E0B'} />

      {/* Produce Crate Container */}
      <mesh castShadow>
        <boxGeometry args={[2.2, 1.6, 1.8]} />
        <meshStandardMaterial
          color={hovered ? '#15803D' : '#121F17'}
          roughness={0.3}
          metalness={0.4}
          wireframe={false}
        />
      </mesh>

      {/* Crate Ribs / Straps */}
      {[-0.8, 0, 0.8].map((offset, i) => (
        <mesh key={i} position={[offset, 0, 0]}>
          <boxGeometry args={[0.15, 1.65, 1.85]} />
          <meshStandardMaterial color="#10B981" metalness={0.7} />
        </mesh>
      ))}

      {/* Floating ZK Shield Badge */}
      <mesh position={[0, 1.2, 0]}>
        <octahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial color="#34D399" emissive="#059669" emissiveIntensity={0.6} />
      </mesh>

      <Text position={[0, -1.2, 0]} fontSize={0.3} color="#6EE7B7" anchorX="center">
        {batchCode} (Click to Inspect)
      </Text>

      {/* 2D Modal Overlay when clicked */}
      {clicked && (
        <Html position={[0, 2.0, 0]} center>
          <div className="bg-farm-dark/95 border border-emerald-500/50 backdrop-blur-md p-4 rounded-xl shadow-2xl w-64 text-left text-xs z-50 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-emerald-900/60 pb-2 mb-2">
              <span className="font-mono font-bold text-emerald-400">{batchCode}</span>
              <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-semibold">
                ✓ Verified
              </span>
            </div>
            <p className="font-bold text-sm text-slate-100 mb-1">{productName}</p>
            <div className="space-y-1 text-slate-300">
              <p>🌾 <span className="text-slate-400">Harvest:</span> {harvestDate}</p>
              <p>📦 <span className="text-slate-400">Available:</span> {quantityKg} kg</p>
              <p>🛡️ <span className="text-slate-400">ZK Proof:</span> Valid Commitment</p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); setClicked(false); }}
              className="mt-3 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-1 rounded-lg text-center transition"
            >
              Close Inspector
            </button>
          </div>
        </Html>
      )}
    </group>
  );
};
