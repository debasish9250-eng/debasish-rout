export const fluidFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform float uScrollProgress;
  uniform vec3 uColorBase;
  uniform vec3 uColorShadow;
  uniform vec3 uColorAccent;
  uniform vec3 uColorHighlight;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // Three-point editorial studio lighting
    vec3 keyDir = normalize(vec3(0.65, 0.85, 0.6));
    vec3 fillDir = normalize(vec3(-0.8, -0.3, 0.45));
    vec3 rimDir = normalize(vec3(-0.35, 0.55, -0.75));

    float keyDiff = max(dot(N, keyDir), 0.0);
    float fillDiff = max(dot(N, fillDir), 0.0);
    float rimDiff = max(dot(N, rimDir), 0.0);

    // Soft matte mineral specular
    vec3 H = normalize(keyDir + V);
    float spec = pow(max(dot(N, H), 0.0), 28.0) * 0.16;

    // Grazing Fresnel for warm terracotta architectural edge
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

    // Elevation & displacement tone mapping
    float crest = smoothstep(-0.14, 0.18, vDisplacement);
    vec3 stone = mix(uColorShadow, uColorBase, keyDiff * 0.78 + 0.22);
    stone = mix(stone, uColorHighlight, crest * 0.42 + fillDiff * 0.14);

    // Subtle terracotta accent along Fresnel edge and scroll shift
    float accentMix = fresnel * (0.34 + uHover * 0.28 + uScrollProgress * 0.18) + rimDiff * 0.08;
    vec3 color = mix(stone, uColorAccent, clamp(accentMix, 0.0, 0.62));
    color += uColorHighlight * spec;

    // Fine stone mineral micro-texture
    float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 0.01) - 0.5) * 0.018;
    color += grain;

    gl_FragColor = vec4(color, 1.0);
  }
`;
