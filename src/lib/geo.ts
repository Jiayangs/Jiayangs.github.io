import * as THREE from 'three';

/**
 * Convert latitude/longitude to a Vector3 position on a unit sphere.
 * Uses geographic convention: lat [-90, 90], lon [-180, 180].
 */
export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number = 1,
  altitude: number = 0,
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180); // polar angle from north pole
  const theta = (lon + 180) * (Math.PI / 180); // azimuthal angle

  const r = radius + altitude;
  const x = -(r * Math.sin(phi) * Math.cos(theta));
  const y = r * Math.cos(phi);
  const z = r * Math.sin(phi) * Math.sin(theta);

  return new THREE.Vector3(x, y, z);
}

/**
 * Compute camera position for viewing a specific location on the globe.
 * Positions the camera along the outward normal from the location point.
 */
export function getCameraPositionForLocation(
  lat: number,
  lon: number,
  distance: number = 2.5,
): THREE.Vector3 {
  return latLonToVector3(lat, lon, 1, distance - 1);
}

/**
 * Convert lat/lon to a Vector3Tuple [x, y, z] for Zustand store.
 */
export function latLonToTuple(
  lat: number,
  lon: number,
  radius: number = 1,
  altitude: number = 0,
): [number, number, number] {
  const v = latLonToVector3(lat, lon, radius, altitude);
  return [v.x, v.y, v.z];
}

/**
 * Get camera position as tuple for a location.
 */
export function getCameraTargetTuple(
  lat: number,
  lon: number,
  distance: number = 2.5,
): [number, number, number] {
  const v = getCameraPositionForLocation(lat, lon, distance);
  return [v.x, v.y, v.z];
}
