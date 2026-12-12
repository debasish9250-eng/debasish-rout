export const imageFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uTime;
  uniform float uStrength;
  uniform float uChromatic;

  varying vec2 vUv;

  vec2 getCoverUv(vec2 uv, vec2 res, vec2 imgRes) {
    vec2 ratio = vec2(
      min((res.x / res.y) / (imgRes.x / imgRes.y), 1.0),
      min((res.y / res.x) / (imgRes.y / imgRes.x), 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  void main() {
    vec2 coverUv = getCoverUv(vUv, uResolution, uImageResolution);

    // Subtle hover zoom matching editorial pacing
    vec2 centered = coverUv - 0.5;
    coverUv = centered * (1.0 - uHover * 0.028) + 0.5;

    // Localized organic wave displacement controlled by uHover
    vec2 dir = vUv - uMouse;
    float dist = length(dir);
    float falloff = exp(-dist * 3.2);
    float wave = sin(dist * 12.0 - uTime * 2.8) * falloff;

    vec2 offset = normalize(dir + 0.0001) * wave * uStrength * uHover;
    // Gentle ambient liquid drift when hovered
    offset.x += sin(coverUv.y * 6.0 + uTime * 1.4) * (uStrength * 0.22) * uHover;
    offset.y += cos(coverUv.x * 5.0 - uTime * 1.1) * (uStrength * 0.22) * uHover;

    vec2 finalUv = clamp(coverUv + offset, 0.001, 0.999);

    // Optional subtle chromatic separation active only during hover transition
    float chroma = uChromatic * uHover * (0.4 + falloff * 0.8);
    vec2 chromaVec = normalize(dir + 0.0001) * chroma;

    float r = texture2D(uTexture, clamp(finalUv + chromaVec, 0.001, 0.999)).r;
    float g = texture2D(uTexture, finalUv).g;
    float b = texture2D(uTexture, clamp(finalUv - chromaVec, 0.001, 0.999)).b;

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;
