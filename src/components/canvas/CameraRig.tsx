import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { easing } from 'maath';
import * as THREE from 'three';
import { useAppStore } from '../../store/useAppStore';

const SMOOTH_TIME = 0.4;

export function CameraRig() {
  const { camera } = useThree();
  const cameraTarget = useAppStore((s) => s.cameraTarget);
  const lookAtTarget = useAppStore((s) => s.lookAtTarget);
  const lookAtRef = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_state, delta) => {
    // Smooth camera position interpolation
    easing.damp3(camera.position, cameraTarget, SMOOTH_TIME, delta);

    // Smooth lookAt interpolation
    easing.damp3(lookAtRef.current, lookAtTarget, SMOOTH_TIME, delta);
    camera.lookAt(lookAtRef.current);
  });

  return null;
}
