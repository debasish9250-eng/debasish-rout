export const noiseFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uScrollProgress;

  varying vec2 vUv;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    // Slow stepped temporal drift to avoid jarring flicker
    float stepTime = floor(uTime * 8.0) * 0.013;
    float grain = hash(gl_FragCoord.xy + stepTime * 17.0);

    // Warm dark charcoal grain speckle
    float alpha = (grain - 0.5) * uOpacity * (1.0 + uScrollProgress * 0.15);
    vec3 ink = vec3(0.098, 0.098, 0.098);

    gl_FragColor = vec4(ink, max(alpha, 0.0));
  }
`;
