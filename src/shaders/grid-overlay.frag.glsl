varying vec2 vUv;

uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;

const float PI = 3.14159265359;
const float LAT_LINES = 18.0;  // Number of latitude lines
const float LON_LINES = 36.0;  // Number of longitude lines
const float LINE_WIDTH = 0.04;  // Line thickness

void main() {
  // Generate latitude lines using UV.y
  float latPattern = abs(sin(vUv.y * PI * LAT_LINES));
  float latLine = 1.0 - smoothstep(0.0, LINE_WIDTH, latPattern);

  // Generate longitude lines using UV.x
  float lonPattern = abs(sin(vUv.x * PI * LON_LINES));
  float lonLine = 1.0 - smoothstep(0.0, LINE_WIDTH, lonPattern);

  // Combine: show line wherever lat OR lon line exists
  float grid = max(latLine, lonLine);

  // Subtle animation: gentle pulse
  float pulse = 0.85 + 0.15 * sin(uTime * 0.5);

  float alpha = grid * uOpacity * pulse;

  // Discard fully transparent fragments for performance
  if (alpha < 0.01) discard;

  gl_FragColor = vec4(uColor, alpha);
}
