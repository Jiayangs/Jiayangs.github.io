import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { locations } from '../../data/locations';
import { latLonToVector3 } from '../../lib/geo';
import { useAppStore } from '../../store/useAppStore';
import { useEarthControls } from '../../hooks/useEarthControls';

function Marker({
  position,
  isSelected,
  color,
  onClick,
}: {
  position: THREE.Vector3;
  isSelected: boolean;
  color: string;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!meshRef.current) return;
    // Pulsing scale animation
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
    const scale = isSelected ? 1.5 : pulse;
    meshRef.current.scale.setScalar(scale);

    // Glow ring pulse
    if (glowRef.current) {
      const glowScale = isSelected ? 3 : 1.5 + Math.sin(state.clock.elapsedTime * 2) * 0.5;
      glowRef.current.scale.setScalar(glowScale);
    }
  });

  return (
    <group position={[position.x, position.y, position.z]}>
      {/* Core dot */}
      <mesh ref={meshRef} onClick={onClick}>
        <sphereGeometry args={[0.015, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {/* Glow ring */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.015, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

export function LocationMarkers() {
  const selectedId = useAppStore((s) => s.selectedLocationId);
  const theme = useAppStore((s) => s.theme);
  const { flyToLocation } = useEarthControls();

  const markerColor = theme === 'dark' ? '#00f0ff' : '#e63946';

  return (
    <>
      {locations.map((loc) => {
        const pos = latLonToVector3(loc.lat, loc.lon, 1, 0.01);
        return (
          <Marker
            key={loc.id}
            position={pos}
            isSelected={selectedId === loc.id}
            color={markerColor}
            onClick={() => flyToLocation(loc.id)}
          />
        );
      })}
    </>
  );
}
