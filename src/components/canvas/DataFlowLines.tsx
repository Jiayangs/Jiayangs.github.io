import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { locations } from '../../data/locations';
import { latLonToVector3 } from '../../lib/geo';
import { useAppStore } from '../../store/useAppStore';

const ARC_SEGMENTS = 64;
const ARC_ALTITUDE = 0.25;
const PULSE_SPEED = 0.3;

/** Connections between consecutive locations */
const connections = locations.slice(0, -1).map((loc, i) => ({
  from: loc,
  to: locations[i + 1],
}));

/**
 * Generate great-circle arc points between two lat/lon positions,
 * elevated above the sphere surface at the midpoint.
 */
function generateArcPoints(
  fromLat: number,
  fromLon: number,
  toLat: number,
  toLon: number,
  segments: number,
  maxAltitude: number,
): THREE.Vector3[] {
  const start = latLonToVector3(fromLat, fromLon).normalize();
  const end = latLonToVector3(toLat, toLon).normalize();
  const points: THREE.Vector3[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    // Slerp between start and end directions
    const dir = new THREE.Vector3().copy(start).lerp(end, t).normalize();
    // Parabolic altitude: peaks at midpoint
    const altitude = 1 + maxAltitude * Math.sin(t * Math.PI);
    points.push(dir.multiplyScalar(altitude));
  }

  return points;
}

/** Single animated arc between two locations */
function FlowArc({
  from,
  to,
  color,
  pulseColor,
}: {
  from: { lat: number; lon: number };
  to: { lat: number; lon: number };
  color: string;
  pulseColor: string;
}) {
  const lineRef = useRef<THREE.Line>(null!);
  const pulseRef = useRef<THREE.Mesh>(null!);

  const { points, curve } = useMemo(() => {
    const pts = generateArcPoints(
      from.lat,
      from.lon,
      to.lat,
      to.lon,
      ARC_SEGMENTS,
      ARC_ALTITUDE,
    );
    const crv = new THREE.CatmullRomCurve3(pts);
    return { points: pts, curve: crv };
  }, [from.lat, from.lon, to.lat, to.lon]);

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, [points]);

  useFrame((state) => {
    if (!pulseRef.current) return;
    // Animate pulse along the curve
    const t = (state.clock.elapsedTime * PULSE_SPEED) % 1;
    const pos = curve.getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      {/* Static arc line */}
      <line ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial color={color} transparent opacity={0.3} />
      </line>

      {/* Traveling pulse */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshBasicMaterial color={pulseColor} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

export function DataFlowLines() {
  const theme = useAppStore((s) => s.theme);

  const arcColor = theme === 'dark' ? '#00f0ff' : '#999999';
  const pulseColor = theme === 'dark' ? '#00f0ff' : '#e63946';

  return (
    <>
      {connections.map(({ from, to }) => (
        <FlowArc
          key={`${from.id}-${to.id}`}
          from={from}
          to={to}
          color={arcColor}
          pulseColor={pulseColor}
        />
      ))}
    </>
  );
}
