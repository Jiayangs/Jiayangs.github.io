import { useRef, useMemo, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '../../store/useAppStore';
import gridVertexShader from '../../shaders/grid-overlay.vert.glsl';
import gridFragmentShader from '../../shaders/grid-overlay.frag.glsl';

const SPHERE_SEGMENTS = 64;

interface TechEarthProps {
  children?: ReactNode;
}

export function TechEarth({ children }: TechEarthProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const autoRotate = useAppStore((s) => s.autoRotate);
  const rotationSpeed = useAppStore((s) => s.rotationSpeed);
  const theme = useAppStore((s) => s.theme);

  // Preload both textures so switching is instant
  const [topoTexture, nightTexture] = useTexture([
    '/textures/earth-topo.jpg',
    '/textures/earth-night.jpg',
  ]);

  // Set proper color space for textures
  topoTexture.colorSpace = THREE.SRGBColorSpace;
  nightTexture.colorSpace = THREE.SRGBColorSpace;

  const activeTexture = theme === 'dark' ? nightTexture : topoTexture;

  // Grid overlay uniforms
  const gridUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#00f0ff') },
      uOpacity: { value: 0.35 },
      uTime: { value: 0 },
    }),
    [],
  );

  // Shared geometry
  const geometry = useMemo(
    () => new THREE.SphereGeometry(1, SPHERE_SEGMENTS, SPHERE_SEGMENTS),
    [],
  );

  useFrame((_state, delta) => {
    // Update grid uniforms based on theme
    gridUniforms.uColor.value.set(theme === 'dark' ? '#00f0ff' : '#333333');
    gridUniforms.uOpacity.value = theme === 'dark' ? 0.35 : 0.25;
    gridUniforms.uTime.value = _state.clock.elapsedTime;

    // Rotate the entire group (earth + markers + annotations)
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += rotationSpeed * delta;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Layer 1: Textured sphere */}
      <mesh geometry={geometry}>
        <meshStandardMaterial
          map={activeTexture}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Layer 2: Grid overlay */}
      <mesh geometry={geometry} renderOrder={1}>
        <shaderMaterial
          vertexShader={gridVertexShader}
          fragmentShader={gridFragmentShader}
          uniforms={gridUniforms}
          transparent
          depthWrite={false}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Children: markers, annotations (rotate with earth) */}
      {children}
    </group>
  );
}
