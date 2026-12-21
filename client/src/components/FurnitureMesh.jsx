import React from 'react';

function WoodLeg({ position, height = 0.22, color = '#5A402D' }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[0.035, 0.025, height, 10]} />
      <meshStandardMaterial color={color} roughness={0.65} />
    </mesh>
  );
}

export default function FurnitureMesh({ item, isSelected, onSelect }) {
  const { type, position = [0, 0, 0], rotationY = 0, scale = 1, color = '#C8B8A6' } = item;
  const radY = (rotationY * Math.PI) / 180;

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(item.uid);
  };

  const renderShape = () => {
    switch (type) {
      case 'sofa':
        return (
          <group>
            {/* Seat base */}
            <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.3, 0.32, 0.95]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            {/* Backrest */}
            <mesh position={[0, 0.72, -0.34]} castShadow receiveShadow>
              <boxGeometry args={[2.3, 0.56, 0.26]} />
              <meshStandardMaterial color={color} roughness={0.88} />
            </mesh>
            {/* Armrests */}
            <mesh position={[-1.03, 0.6, 0.02]} castShadow receiveShadow>
              <boxGeometry args={[0.24, 0.38, 0.92]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            <mesh position={[1.03, 0.6, 0.02]} castShadow receiveShadow>
              <boxGeometry args={[0.24, 0.38, 0.92]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            {/* Accent throw pillows */}
            <mesh position={[-0.7, 0.68, -0.14]} rotation={[0.2, 0.3, 0.1]} castShadow>
              <boxGeometry args={[0.38, 0.32, 0.1]} />
              <meshStandardMaterial color="#B86B4E" roughness={0.9} />
            </mesh>
            <mesh position={[0.7, 0.68, -0.14]} rotation={[0.2, -0.25, -0.1]} castShadow>
              <boxGeometry args={[0.38, 0.32, 0.1]} />
              <meshStandardMaterial color="#6D7B68" roughness={0.9} />
            </mesh>
            {/* Legs */}
            <WoodLeg position={[-0.98, 0.11, -0.34]} />
            <WoodLeg position={[0.98, 0.11, -0.34]} />
            <WoodLeg position={[-0.98, 0.11, 0.34]} />
            <WoodLeg position={[0.98, 0.11, 0.34]} />
          </group>
        );

      case 'armchair':
        return (
          <group>
            <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.92, 0.28, 0.85]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.72, -0.31]} castShadow receiveShadow>
              <boxGeometry args={[0.92, 0.56, 0.22]} />
              <meshStandardMaterial color={color} roughness={0.88} />
            </mesh>
            <mesh position={[-0.37, 0.56, 0.02]} castShadow>
              <boxGeometry args={[0.16, 0.28, 0.82]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            <mesh position={[0.37, 0.56, 0.02]} castShadow>
              <boxGeometry args={[0.16, 0.28, 0.82]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            <WoodLeg position={[-0.35, 0.12, -0.3]} height={0.24} />
            <WoodLeg position={[0.35, 0.12, -0.3]} height={0.24} />
            <WoodLeg position={[-0.35, 0.12, 0.3]} height={0.24} />
            <WoodLeg position={[0.35, 0.12, 0.3]} height={0.24} />
          </group>
        );

      case 'coffee_table':
        return (
          <group>
            <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.4, 0.08, 0.75]} />
              <meshStandardMaterial color={color} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.15, 0.04, 0.52]} />
              <meshStandardMaterial color={color} roughness={0.6} />
            </mesh>
            <WoodLeg position={[-0.58, 0.21, -0.28]} height={0.42} color="#3B2E24" />
            <WoodLeg position={[0.58, 0.21, -0.28]} height={0.42} color="#3B2E24" />
            <WoodLeg position={[-0.58, 0.21, 0.28]} height={0.42} color="#3B2E24" />
            <WoodLeg position={[0.58, 0.21, 0.28]} height={0.42} color="#3B2E24" />
          </group>
        );

      case 'dining_table':
        return (
          <group>
            <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.2, 0.09, 1.1]} />
              <meshStandardMaterial color={color} roughness={0.5} />
            </mesh>
            <WoodLeg position={[-0.95, 0.38, -0.44]} height={0.76} color={color} />
            <WoodLeg position={[0.95, 0.38, -0.44]} height={0.76} color={color} />
            <WoodLeg position={[-0.95, 0.38, 0.44]} height={0.76} color={color} />
            <WoodLeg position={[0.95, 0.38, 0.44]} height={0.76} color={color} />
          </group>
        );

      case 'chair':
        return (
          <group>
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.48, 0.06, 0.48]} />
              <meshStandardMaterial color={color} roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.74, -0.2]} castShadow>
              <boxGeometry args={[0.46, 0.52, 0.06]} />
              <meshStandardMaterial color={color} roughness={0.75} />
            </mesh>
            <WoodLeg position={[-0.19, 0.22, -0.19]} height={0.44} color="#5A402D" />
            <WoodLeg position={[0.19, 0.22, -0.19]} height={0.44} color="#5A402D" />
            <WoodLeg position={[-0.19, 0.22, 0.19]} height={0.44} color="#5A402D" />
            <WoodLeg position={[0.19, 0.22, 0.19]} height={0.44} color="#5A402D" />
          </group>
        );

      case 'bed':
        return (
          <group>
            {/* Base frame */}
            <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.0, 0.32, 2.3]} />
              <meshStandardMaterial color="#7D6249" roughness={0.7} />
            </mesh>
            {/* Headboard */}
            <mesh position={[0, 0.78, -1.08]} castShadow receiveShadow>
              <boxGeometry args={[2.06, 1.12, 0.14]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            {/* Mattress */}
            <mesh position={[0, 0.48, 0.03]} castShadow receiveShadow>
              <boxGeometry args={[1.88, 0.22, 2.16]} />
              <meshStandardMaterial color="#F4F1EC" roughness={0.95} />
            </mesh>
            {/* Blanket */}
            <mesh position={[0, 0.53, 0.45]} castShadow receiveShadow>
              <boxGeometry args={[1.9, 0.16, 1.32]} />
              <meshStandardMaterial color={color} roughness={0.9} />
            </mesh>
            {/* Pillows */}
            <mesh position={[-0.48, 0.64, -0.72]} castShadow>
              <boxGeometry args={[0.72, 0.14, 0.4]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
            </mesh>
            <mesh position={[0.48, 0.64, -0.72]} castShadow>
              <boxGeometry args={[0.72, 0.14, 0.4]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
            </mesh>
          </group>
        );

      case 'side_table':
        return (
          <group>
            <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.55, 0.36, 0.48]} />
              <meshStandardMaterial color={color} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.43, 0.25]}>
              <boxGeometry args={[0.16, 0.03, 0.03]} />
              <meshStandardMaterial color="#2D2A27" metalness={0.5} roughness={0.3} />
            </mesh>
            <WoodLeg position={[-0.22, 0.12, -0.18]} height={0.24} />
            <WoodLeg position={[0.22, 0.12, -0.18]} height={0.24} />
            <WoodLeg position={[-0.22, 0.12, 0.18]} height={0.24} />
            <WoodLeg position={[0.22, 0.12, 0.18]} height={0.24} />
          </group>
        );

      case 'bookshelf':
        return (
          <group>
            <mesh position={[-0.58, 1.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.06, 2.1, 0.42]} />
              <meshStandardMaterial color={color} roughness={0.65} />
            </mesh>
            <mesh position={[0.58, 1.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.06, 2.1, 0.42]} />
              <meshStandardMaterial color={color} roughness={0.65} />
            </mesh>
            {[0.12, 0.62, 1.12, 1.62, 2.08].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.2, 0.05, 0.42]} />
                <meshStandardMaterial color={color} roughness={0.65} />
              </mesh>
            ))}
            {/* Decorative books */}
            <mesh position={[-0.28, 0.78, 0]} castShadow>
              <boxGeometry args={[0.28, 0.24, 0.22]} />
              <meshStandardMaterial color="#4A5D52" roughness={0.8} />
            </mesh>
            <mesh position={[0.22, 1.28, 0]} castShadow>
              <boxGeometry args={[0.32, 0.24, 0.22]} />
              <meshStandardMaterial color="#C06C4E" roughness={0.8} />
            </mesh>
            <mesh position={[-0.1, 1.76, 0]} castShadow>
              <cylinderGeometry args={[0.08, 0.1, 0.22, 12]} />
              <meshStandardMaterial color="#EAE2D6" roughness={0.6} />
            </mesh>
          </group>
        );

      case 'wardrobe':
        return (
          <group>
            <mesh position={[0, 1.1, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.6, 2.2, 0.65]} />
              <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
            <mesh position={[-0.06, 1.1, 0.34]}>
              <boxGeometry args={[0.03, 0.38, 0.03]} />
              <meshStandardMaterial color="#3A3530" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0.06, 1.1, 0.34]}>
              <boxGeometry args={[0.03, 0.38, 0.03]} />
              <meshStandardMaterial color="#3A3530" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>
        );

      case 'tv_unit':
        return (
          <group>
            {/* Console */}
            <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.95, 0.44, 0.46]} />
              <meshStandardMaterial color={color} roughness={0.6} />
            </mesh>
            <WoodLeg position={[-0.82, 0.08, -0.15]} height={0.16} color="#2A2622" />
            <WoodLeg position={[0.82, 0.08, -0.15]} height={0.16} color="#2A2622" />
            <WoodLeg position={[-0.82, 0.08, 0.15]} height={0.16} color="#2A2622" />
            <WoodLeg position={[0.82, 0.08, 0.15]} height={0.16} color="#2A2622" />
            {/* TV screen */}
            <mesh position={[0, 1.02, -0.05]} castShadow>
              <boxGeometry args={[1.48, 0.84, 0.06]} />
              <meshStandardMaterial color="#18181A" metalness={0.35} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.57, -0.05]}>
              <boxGeometry args={[0.38, 0.08, 0.18]} />
              <meshStandardMaterial color="#2A2A2D" metalness={0.5} roughness={0.4} />
            </mesh>
          </group>
        );

      case 'lamp':
        return (
          <group>
            <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.22, 0.24, 0.06, 20]} />
              <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.9, 0]} castShadow>
              <cylinderGeometry args={[0.02, 0.025, 1.72, 12]} />
              <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, 1.72, 0]} castShadow>
              <cylinderGeometry args={[0.18, 0.3, 0.36, 20, 1, true]} />
              <meshStandardMaterial color="#FBF3E0" emissive="#FCE7B2" emissiveIntensity={0.65} side={2} />
            </mesh>
          </group>
        );

      case 'plant':
        return (
          <group>
            <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.24, 0.18, 0.44, 16]} />
              <meshStandardMaterial color="#D9CFC3" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.45, 0]}>
              <cylinderGeometry args={[0.22, 0.22, 0.04, 16]} />
              <meshStandardMaterial color="#4A392C" roughness={0.95} />
            </mesh>
            <mesh position={[0, 0.72, 0]} castShadow>
              <cylinderGeometry args={[0.025, 0.035, 0.55, 8]} />
              <meshStandardMaterial color="#5C4938" roughness={0.9} />
            </mesh>
            <mesh position={[0, 1.05, 0]} castShadow>
              <dodecahedronGeometry args={[0.38, 1]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            <mesh position={[0.18, 1.28, 0.12]} castShadow>
              <dodecahedronGeometry args={[0.24, 1]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
            <mesh position={[-0.18, 1.18, -0.1]} castShadow>
              <dodecahedronGeometry args={[0.22, 1]} />
              <meshStandardMaterial color={color} roughness={0.85} />
            </mesh>
          </group>
        );

      case 'rug':
        return (
          <mesh position={[0, 0.015, 0]} receiveShadow>
            <boxGeometry args={[3.4, 0.025, 2.4]} />
            <meshStandardMaterial color={color} roughness={0.98} />
          </mesh>
        );

      case 'wall_art':
        return (
          <group>
            <mesh castShadow>
              <boxGeometry args={[1.6, 1.1, 0.06]} />
              <meshStandardMaterial color="#3A2F26" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.035]}>
              <boxGeometry args={[1.44, 0.94, 0.02]} />
              <meshStandardMaterial color="#F2EDE5" roughness={0.9} />
            </mesh>
            <mesh position={[-0.15, 0.05, 0.048]}>
              <circleGeometry args={[0.28, 24]} />
              <meshStandardMaterial color={color} roughness={0.8} />
            </mesh>
            <mesh position={[0.26, -0.14, 0.05]}>
              <planeGeometry args={[0.45, 0.45]} />
              <meshStandardMaterial color="#4B5A4D" roughness={0.85} />
            </mesh>
          </group>
        );

      default:
        return (
          <mesh position={[0, 0.4, 0]} castShadow>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
    }
  };

  return (
    <group position={position} rotation={[0, radY, 0]} scale={[scale, scale, scale]} onClick={handleClick}>
      {renderShape()}
      {isSelected && (
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.95, 1.05, 36]} />
          <meshBasicMaterial color="#C06C4E" transparent opacity={0.9} />
        </mesh>
      )}
    </group>
  );
}
