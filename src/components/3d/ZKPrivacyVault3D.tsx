import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const ZKPrivacyVaultScene: React.FC = () => {
  const vaultRef = useRef<THREE.Group>(null);
  const [proofGenerated, setProofGenerated] = useState<boolean>(false);

  useFrame((_, delta) => {
    if (vaultRef.current) {
      vaultRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={vaultRef} onClick={() => setProofGenerated(!proofGenerated)}>
      <ambientLight intensity={0.9} />
      <pointLight position={[3, 4, 3]} intensity={2} color="#10B981" />

      {/* Encrypted Private Vault Outer Shell */}
      <mesh>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial
          color="#0F172A"
          roughness={0.2}
          metalness={0.9}
          wireframe={true}
        />
      </mesh>

      {/* Glowing Inner Shielded Secret (Farmer PII / Document) */}
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.8, 0]} />
        <MeshWobbleMaterial
          color={proofGenerated ? '#10B981' : '#8B5CF6'}
          factor={0.4}
          speed={3}
          emissive={proofGenerated ? '#059669' : '#6D28D9'}
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Floating ZK Verification Banner */}
      <Float speed={2} floatIntensity={0.4}>
        <Text position={[0, 2.2, 0]} fontSize={0.38} color="#6EE7B7" anchorX="center">
          {proofGenerated ? 'PROOF VERIFIED ✓' : 'CLICK TO GENERATE ZK PROOF'}
        </Text>
      </Float>

      <Text position={[0, -2.0, 0]} fontSize={0.26} color="#94A3B8" anchorX="center">
        {proofGenerated
          ? 'Verified claim without revealing raw identity or certificates'
          : 'Zero-Knowledge Selective Disclosure Engine'}
      </Text>
    </group>
  );
};
