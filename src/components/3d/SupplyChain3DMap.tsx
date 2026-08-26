import React from 'react';
import { Float, Text } from '@react-three/drei';

interface SupplyChain3DMapProps {
  hasDiscrepancy?: boolean;
  activeStageIndex?: number; // 0: Farm, 1: Collection, 2: Transport, 3: City Hub, 4: Delivered
}

export const SupplyChain3DMapScene: React.FC<SupplyChain3DMapProps> = ({
  hasDiscrepancy = false,
  activeStageIndex = 2
}) => {
  const nodes = [
    { label: '🌾 Farm', x: -6, color: '#10B981' },
    { label: '📦 Collection Hub', x: -3, color: '#F59E0B' },
    { label: '🚚 Transport', x: 0, color: hasDiscrepancy ? '#EF4444' : '#10B981' },
    { label: '🏢 City Hub', x: 3, color: hasDiscrepancy ? '#EF4444' : '#38BDF8' },
    { label: '🏙️ Delivered', x: 6, color: '#34D399' }
  ];

  return (
    <>
      <ambientLight intensity={0.9} />
      <pointLight position={[0, 8, 5]} intensity={1.5} />

      {/* Connecting Pipe / Route */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 13, 16]} />
        <meshStandardMaterial color={hasDiscrepancy ? '#EF4444' : '#10B981'} emissive={hasDiscrepancy ? '#B91C1C' : '#047857'} />
      </mesh>

      {/* 5 Nodes */}
      {nodes.map((node, i) => {
        const isActive = i <= activeStageIndex;
        const isDiscrepancyNode = hasDiscrepancy && (i === 2 || i === 3);

        return (
          <group key={i} position={[node.x, 0, 0]}>
            {/* Sphere Node */}
            <mesh>
              <sphereGeometry args={[isDiscrepancyNode ? 0.65 : 0.5, 32, 32]} />
              <meshStandardMaterial
                color={isDiscrepancyNode ? '#EF4444' : isActive ? node.color : '#334155'}
                emissive={isDiscrepancyNode ? '#991B1B' : isActive ? node.color : '#000000'}
                emissiveIntensity={isDiscrepancyNode ? 0.8 : 0.4}
              />
            </mesh>

            {/* Pulsing ring if active or discrepancy */}
            {(isActive || isDiscrepancyNode) && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.7, 0.85, 32]} />
                <meshBasicMaterial
                  color={isDiscrepancyNode ? '#EF4444' : node.color}
                  side={2}
                  transparent
                  opacity={0.8}
                />
              </mesh>
            )}

            {/* Label */}
            <Float speed={1.5} floatIntensity={0.2}>
              <Text position={[0, 1.2, 0]} fontSize={0.35} color={isDiscrepancyNode ? '#FCA5A5' : '#F8FAFC'} anchorX="center">
                {isDiscrepancyNode ? `⚠ ${node.label} (Alert!)` : node.label}
              </Text>
            </Float>
          </group>
        );
      })}
    </>
  );
};
