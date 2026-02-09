varying vec2 vUv;

void main() {
  vUv = uv;
  // Slight outward offset to prevent z-fighting with the textured sphere
  vec3 displaced = position + normal * 0.002;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
