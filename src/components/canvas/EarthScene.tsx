import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import { TechEarth } from './TechEarth';
import { StarField } from './StarField';
import { LocationMarkers } from './LocationMarkers';
import { CameraRig } from './CameraRig';
import { DataFlowLines } from './DataFlowLines';
import { Annotations } from '../overlay/Annotations';
import { useAppStore } from '../../store/useAppStore';

/** Signals loading complete once mounted (textures resolved by Suspense) */
function ReadySignal() {
  const setIsLoading = useAppStore((s) => s.setIsLoading);
  useEffect(() => {
    setIsLoading(false);
  }, [setIsLoading]);
  return null;
}

export default function EarthScene() {
  const theme = useAppStore((s) => s.theme);

  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <color
        attach="background"
        args={[theme === 'dark' ? '#050510' : '#f0f0f5']}
      />
      <Suspense fallback={null}>
        <ambientLight intensity={theme === 'dark' ? 0.3 : 0.8} />
        <directionalLight
          position={[5, 3, 5]}
          intensity={theme === 'dark' ? 0.5 : 1.0}
        />
        <TechEarth>
          <LocationMarkers />
          <DataFlowLines />
          <Annotations />
        </TechEarth>
        <StarField />
        <CameraRig />
        <ReadySignal />
      </Suspense>
    </Canvas>
  );
}
