export const fluidVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uDistortion;
  uniform float uScrollProgress;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;
  varying vec2 vUv;

  // Ashima 3D Simplex Noise
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  vec3 displacePoint(vec3 p) {
    float slowTime = uTime * 0.24;
    float scrollFreq = 1.15 + uScrollProgress * 0.55;

    // Low-frequency architectural fold + finer mineral ripple
    float baseNoise = snoise(p * scrollFreq + vec3(slowTime, -slowTime * 0.6, slowTime * 0.4));
    float detailNoise = snoise(p * 2.35 - vec3(slowTime * 0.7, slowTime * 0.5, 0.0)) * 0.35;

    // Localized pointer attraction/ripple
    vec3 pointerDir = normalize(vec3(uMouse.x, uMouse.y, 0.65));
    float pointerFocus = pow(max(0.0, dot(normalize(p), pointerDir)), 2.5);
    float pointerRipple = sin(pointerFocus * 6.0 - uTime * 2.2) * 0.06 * uHover;

    float amp = uDistortion * (1.0 + uHover * 0.45 + uScrollProgress * 0.35);
    float disp = (baseNoise + detailNoise) * amp + pointerRipple;

    return p + normalize(p) * disp;
  }

  void main() {
    vUv = uv;

    vec3 displaced = displacePoint(position);
    vDisplacement = length(displaced) - length(position);

    // Compute smooth perturbed normals via orthonormal tangent finite differences
    float eps = 0.015;
    vec3 up = abs(normal.y) < 0.999 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, normal));
    vec3 bitangent = normalize(cross(normal, tangent));

    vec3 neighborA = displacePoint(position + tangent * eps);
    vec3 neighborB = displacePoint(position + bitangent * eps);
    vec3 computedNormal = normalize(cross(neighborA - displaced, neighborB - displaced));

    vNormal = normalize(normalMatrix * computedNormal);
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;
