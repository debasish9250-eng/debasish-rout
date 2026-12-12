import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScrollProgress;
  attribute float aScale;
  attribute float aAccent;

  varying float vAccent;
  varying float vAlpha;

  void main() {
    vAccent = aAccent;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthFade = smoothstep(-7.0, -1.5, mvPosition.z);
    vAlpha = (0.38 + aAccent * 0.26) * depthFade * (1.0 - uScrollProgress * 0.35);

    gl_PointSize = aScale * uPixelRatio * (14.0 / max(-mvPosition.z, 1.0));
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 uColorInk;
  uniform vec3 uColorAccent;

  varying float vAccent;
  varying float vAlpha;

  void main() {
    vec2 center = gl_PointCoord - 0.5;
    float dist = length(center);
    if (dist > 0.5) discard;

    float softEdge = 1.0 - smoothstep(0.28, 0.5, dist);
    vec3 color = mix(uColorInk, uColorAccent, step(0.84, vAccent));

    gl_FragColor = vec4(color, softEdge * vAlpha);
  }
`;

function createDeterministicRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function ParticleSystem({
  pointerRef,
  scrollRef,
  count = 200,
  pulseRef,
}) {
  const pointsRef = useRef(null);
  const materialRef = useRef(null);
  const smoothedPointer = useRef(new THREE.Vector2(0, 0));
  const burstFactor = useRef(0);
  const lastSeenPulse = useRef(0);

  const { geometry, basePositions, phases } = useMemo(() => {
    const rand = createDeterministicRandom(4207);
    const positions = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const accents = new Float32Array(count);
    const phaseOffsets = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 1.55 + rand() * 1.45;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.82;
      const z = radius * Math.cos(phi) * 0.75;

      const idx = i * 3;
      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;

      base[idx] = x;
      base[idx + 1] = y;
      base[idx + 2] = z;

      scales[i] = 0.7 + rand() * 1.6;
      accents[i] = rand();
      phaseOffsets[i] = rand() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aAccent', new THREE.BufferAttribute(accents, 1));

    return { geometry: geo, basePositions: base, phases: phaseOffsets };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: {
        value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.75) : 1,
      },
      uScrollProgress: { value: 0 },
      uColorInk: { value: new THREE.Color('#3B82F6') },
      uColorAccent: { value: new THREE.Color('#C8F135') },
    }),
    []
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const pointer = pointerRef?.current;
    const heroProgress = scrollRef?.current?.heroProgress ?? 0;

    smoothedPointer.current.x = THREE.MathUtils.damp(
      smoothedPointer.current.x,
      pointer?.active ? pointer.targetX * 1.6 : 0,
      3.5,
      delta
    );
    smoothedPointer.current.y = THREE.MathUtils.damp(
      smoothedPointer.current.y,
      pointer?.active ? pointer.targetY * 1.2 : 0,
      3.5,
      delta
    );

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uScrollProgress.value = heroProgress;
    }

    const posAttr = geometry.getAttribute('position');
    const arr = posAttr.array;
    const pointerActive = Boolean(pointer?.active);
    if (pulseRef && pulseRef.current !== lastSeenPulse.current) {
      lastSeenPulse.current = pulseRef.current;
      burstFactor.current = 1.0;
    }
    burstFactor.current = THREE.MathUtils.damp(burstFactor.current, 0, 3.2, delta);
    const expansion = 1 + heroProgress * 0.22 + burstFactor.current * 0.42;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const ph = phases[i];

      let tx = basePositions[idx] * expansion + Math.sin(t * 0.35 + ph) * 0.06;
      let ty = basePositions[idx + 1] * expansion + Math.cos(t * 0.28 + ph) * 0.06;
      const tz = basePositions[idx + 2] + Math.sin(t * 0.22 + ph) * 0.05;

      // Subtle repulsion / attraction field near pointer
      if (pointerActive) {
        const dx = tx - smoothedPointer.current.x;
        const dy = ty - smoothedPointer.current.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 1.1 && distSq > 0.001) {
          const force = (1.1 - distSq) * 0.16;
          tx += dx * force;
          ty += dy * force;
        }
      }

      const lerpFactor = 1 - Math.exp(-3.5 * delta);
      arr[idx] += (tx - arr[idx]) * lerpFactor;
      arr[idx + 1] += (ty - arr[idx + 1]) * lerpFactor;
      arr[idx + 2] += (tz - arr[idx + 2]) * lerpFactor;
    }

    posAttr.needsUpdate = true;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.035 + heroProgress * 0.25;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}
