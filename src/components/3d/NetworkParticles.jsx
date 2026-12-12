import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const nodeVertexShader = /* glsl */ `
  uniform float uPixelRatio;
  attribute float aAccent;
  attribute float aScale;
  varying float vAccent;

  void main() {
    vAccent = aAccent;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(-mvPos.z, 1.0));
  }
`;

const nodeFragmentShader = /* glsl */ `
  uniform vec3 uColorInk;
  uniform vec3 uColorAccent;
  varying float vAccent;

  void main() {
    float dist = length(gl_PointCoord - 0.5);
    if (dist > 0.5) discard;
    float alpha = 1.0 - smoothstep(0.28, 0.5, dist);
    vec3 col = mix(uColorInk, uColorAccent, step(0.74, vAccent));
    gl_FragColor = vec4(col, alpha * 0.85);
  }
`;

function createRng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Abstract autonomous network topology visualization for the Research section.
 * Renders interconnected spatial nodes and dynamic edge links with subtle pointer reactivity.
 */
export default function NetworkParticles({
  pointerRef,
  scrollRef,
  nodeCount = 46,
  pulseRef,
}) {
  const groupRef = useRef(null);
  const smoothedPointer = useRef(new THREE.Vector2(0, 0));
  const pulseValue = useRef(0);
  const lastSeenPulse = useRef(0);

  const {
    pointGeo,
    lineGeo,
    basePositions,
    phases,
    edgePairs,
  } = useMemo(() => {
    const rand = createRng(9127);
    const positions = new Float32Array(nodeCount * 3);
    const base = new Float32Array(nodeCount * 3);
    const scales = new Float32Array(nodeCount);
    const accents = new Float32Array(nodeCount);
    const phaseArr = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 0.75 + rand() * 1.15;

      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.18;
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
      const z = radius * Math.cos(phi) * 0.75;

      const idx = i * 3;
      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;

      base[idx] = x;
      base[idx + 1] = y;
      base[idx + 2] = z;

      scales[i] = 1.3 + rand() * 1.5;
      accents[i] = rand();
      phaseArr[i] = rand() * Math.PI * 2;
    }

    // Build deterministic topology edges between nearby nodes
    const pairs = [];
    const maxDistSq = 1.15 * 1.15;
    for (let i = 0; i < nodeCount; i++) {
      let connections = 0;
      for (let j = i + 1; j < nodeCount && connections < 3; j++) {
        const dx = base[i * 3] - base[j * 3];
        const dy = base[i * 3 + 1] - base[j * 3 + 1];
        const dz = base[i * 3 + 2] - base[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxDistSq) {
          pairs.push([i, j]);
          connections++;
        }
      }
    }

    const linePositions = new Float32Array(pairs.length * 6);
    for (let k = 0; k < pairs.length; k++) {
      const [a, b] = pairs[k];
      linePositions[k * 6] = positions[a * 3];
      linePositions[k * 6 + 1] = positions[a * 3 + 1];
      linePositions[k * 6 + 2] = positions[a * 3 + 2];
      linePositions[k * 6 + 3] = positions[b * 3];
      linePositions[k * 6 + 4] = positions[b * 3 + 1];
      linePositions[k * 6 + 5] = positions[b * 3 + 2];
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    pGeo.setAttribute('aAccent', new THREE.BufferAttribute(accents, 1));

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    return {
      pointGeo: pGeo,
      lineGeo: lGeo,
      basePositions: base,
      phases: phaseArr,
      edgePairs: pairs,
    };
  }, [nodeCount]);

  const uniforms = useMemo(
    () => ({
      uPixelRatio: {
        value:
          typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.75) : 1,
      },
      uColorInk: { value: new THREE.Color('#3B82F6') },
      uColorAccent: { value: new THREE.Color('#C8F135') },
    }),
    []
  );

  useEffect(() => {
    return () => {
      pointGeo.dispose();
      lineGeo.dispose();
    };
  }, [pointGeo, lineGeo]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const pointer = pointerRef?.current;
    const progress = scrollRef?.current?.progress ?? 0;

    smoothedPointer.current.x = THREE.MathUtils.damp(
      smoothedPointer.current.x,
      pointer?.active ? pointer.targetX : 0,
      3.5,
      delta
    );
    smoothedPointer.current.y = THREE.MathUtils.damp(
      smoothedPointer.current.y,
      pointer?.active ? pointer.targetY : 0,
      3.5,
      delta
    );

    if (pulseRef && pulseRef.current !== lastSeenPulse.current) {
      lastSeenPulse.current = pulseRef.current;
      pulseValue.current = 1.0;
    }
    pulseValue.current = THREE.MathUtils.damp(pulseValue.current, 0, 3.4, delta);

    const posAttr = pointGeo.getAttribute('position');
    const posArr = posAttr.array;
    const pulseSpread = 1 + pulseValue.current * 0.28;

    for (let i = 0; i < nodeCount; i++) {
      const idx = i * 3;
      const ph = phases[i];
      posArr[idx] = (basePositions[idx] + Math.sin(t * 0.45 + ph) * 0.07) * pulseSpread;
      posArr[idx + 1] =
        (basePositions[idx + 1] + Math.cos(t * 0.38 + ph) * 0.07) * pulseSpread;
      posArr[idx + 2] =
        (basePositions[idx + 2] + Math.sin(t * 0.3 + ph) * 0.06) * pulseSpread;
    }
    posAttr.needsUpdate = true;

    const lineAttr = lineGeo.getAttribute('position');
    const lineArr = lineAttr.array;
    for (let k = 0; k < edgePairs.length; k++) {
      const [a, b] = edgePairs[k];
      const baseK = k * 6;
      lineArr[baseK] = posArr[a * 3];
      lineArr[baseK + 1] = posArr[a * 3 + 1];
      lineArr[baseK + 2] = posArr[a * 3 + 2];
      lineArr[baseK + 3] = posArr[b * 3];
      lineArr[baseK + 4] = posArr[b * 3 + 1];
      lineArr[baseK + 5] = posArr[b * 3 + 2];
    }
    lineAttr.needsUpdate = true;

    if (groupRef.current) {
      groupRef.current.rotation.y =
        t * 0.07 + smoothedPointer.current.x * 0.32 + progress * 0.9;
      groupRef.current.rotation.x =
        -smoothedPointer.current.y * 0.22 + Math.sin(t * 0.3) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#3B82F6" transparent opacity={0.3} />
      </lineSegments>
      <points geometry={pointGeo}>
        <shaderMaterial
          vertexShader={nodeVertexShader}
          fragmentShader={nodeFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}
