export const imageVertexShader = /* glsl */ `
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScrollVelocity;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Subtle organic curvature during hover and scroll momentum
    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 7.5 - uTime * 2.4) * exp(-dist * 2.4);
    pos.z += ripple * 0.035 * uHover;
    pos.z += sin(uv.y * 3.14159) * clamp(uScrollVelocity * 0.08, -0.04, 0.04);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;
