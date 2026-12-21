import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';
import FurnitureMesh from './FurnitureMesh';

export default function RoomCanvas({
  roomConfig,
  items,
  selectedUid,
  onSelectItem,
  showGrid,
  showWalls,
  timeOfDay = 'day',
}) {
  const { width = 10, depth = 8, wallColor = '#F4F0EA', floorColor = '#C7A984' } = roomConfig;
  const wallHeight = 3.6;
  const isNight = timeOfDay === 'night';

  return (
    <div className={`relative h-full w-full transition-colors duration-700 ${isNight ? 'bg-[#101827]' : 'bg-[#ECE7DF]'}`}>
      <Canvas
        shadows
        camera={{ position: [8.5, 6.2, 9.2], fov: 42 }}
        onPointerMissed={() => onSelectItem(null)}
      >
        <color attach="background" args={[isNight ? '#101827' : '#EAE4DC']} />
        <ambientLight intensity={isNight ? 0.12 : 0.72} color={isNight ? '#9DB8FF' : '#FFF4E5'} />
        <hemisphereLight args={isNight ? ['#263B63', '#090F1C', 0.18] : ['#FFFDF8', '#C8B8A6', 0.62]} />
        <directionalLight
          position={isNight ? [-5, 8, -4] : [7, 11, 7]}
          color={isNight ? '#7898E8' : '#FFF1D9'}
          intensity={isNight ? 0.16 : 1.45}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        {isNight && (
          <>
            {/* Warm indoor pools of light against the cool night ambience */}
            <pointLight position={[1.8, 2.7, 1.4]} color="#FFB66E" intensity={4.2} distance={12} decay={2} />
            <pointLight position={[-2.4, 2.5, -1.8]} color="#FFD19A" intensity={2.2} distance={8} decay={2} />
            <spotLight position={[0, 3.35, 1.2]} angle={0.72} penumbra={0.8} intensity={1.1} color="#FFD4A3" castShadow />
          </>
        )}

        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[width, depth]} />
          <meshStandardMaterial color={floorColor} roughness={0.78} />
        </mesh>

        {/* Subtle floor border */}
        <mesh position={[0, -0.06, 0]} receiveShadow>
          <boxGeometry args={[width + 0.16, 0.11, depth + 0.16]} />
          <meshStandardMaterial color="#8E7E6C" roughness={0.9} />
        </mesh>

        {showGrid && (
          <gridHelper args={[Math.max(width, depth), Math.max(width, depth) * 2, '#B6A998', '#CFC4B4']} position={[0, 0.008, 0]} />
        )}

        {/* Walls */}
        {showWalls && (
          <group>
            {/* Back wall */}
            <mesh position={[0, wallHeight / 2, -depth / 2]} receiveShadow>
              <boxGeometry args={[width + 0.16, wallHeight, 0.14]} />
              <meshStandardMaterial color={isNight ? wallColor : wallColor} roughness={0.92} />
            </mesh>
            {/* Left wall */}
            <mesh position={[-width / 2, wallHeight / 2, 0]} receiveShadow>
              <boxGeometry args={[0.14, wallHeight, depth]} />
              <meshStandardMaterial color={isNight ? wallColor : wallColor} roughness={0.92} />
            </mesh>
            {/* Baseboard back */}
            <mesh position={[0, 0.07, -depth / 2 + 0.08]}>
              <boxGeometry args={[width, 0.14, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.8} />
            </mesh>
            {/* Baseboard left */}
            <mesh position={[-width / 2 + 0.08, 0.07, 0]}>
              <boxGeometry args={[0.04, 0.14, depth]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.8} />
            </mesh>
            {/* Subtle window frame on left wall */}
            <group position={[-width / 2 + 0.08, 1.95, 0]}>
              <mesh>
                <boxGeometry args={[0.05, 1.5, 2.2]} />
                <meshStandardMaterial
                  color={isNight ? '#172B4B' : '#CFE2EA'}
                  emissive={isNight ? '#4167A5' : '#DCECF2'}
                  emissiveIntensity={isNight ? 0.42 : 0.55}
                  roughness={0.2}
                />
              </mesh>
              <mesh position={[0.02, 0, 0]}>
                <boxGeometry args={[0.04, 1.5, 0.06]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
              <mesh position={[0.02, 0, 0]}>
                <boxGeometry args={[0.04, 0.06, 2.2]} />
                <meshStandardMaterial color={isNight ? '#A9BFEA' : '#FFFFFF'} emissive={isNight ? '#6E91D5' : '#FFFFFF'} emissiveIntensity={isNight ? 0.25 : 0.05} />
              </mesh>
            </group>
          </group>
        )}

        {/* Furniture items */}
        {items.map((item) => (
          <FurnitureMesh
            key={item.uid}
            item={item}
            isSelected={item.uid === selectedUid}
            onSelect={onSelectItem}
          />
        ))}

        <ContactShadows position={[0, 0.005, 0]} opacity={isNight ? 0.48 : 0.3} scale={16} blur={2.4} far={5} />
        <Environment preset={isNight ? 'city' : 'apartment'} />
        <OrbitControls
          makeDefault
          maxPolarAngle={Math.PI / 2 - 0.04}
          minDistance={3}
          maxDistance={22}
          target={[0, 0.7, 0]}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-stone-600 shadow-sm backdrop-blur">
        {isNight ? 'Night ambience · Warm indoor lighting' : 'Daylight ambience · Natural room lighting'} · Drag to orbit · Scroll to zoom
      </div>
    </div>
  );
}
