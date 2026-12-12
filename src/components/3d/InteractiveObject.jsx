import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { fluidVertexShader } from '../../shaders/fluidVertex';
import { fluidFragmentShader } from '../../shaders/fluidFragment';
import { ANIMATION_CONFIG } from '../../utils/animationConfig';

export default function InteractiveObject({
  pointerRef,
  scrollRef,
  subdivisions = 56,
  isHoveredRef,
}) {
  const groupRef = useRef(null);
  const meshRef = useRef(null);
  const ringRef = useRef(null);
  const materialRef = useRef(null);

  const smoothedMouse = useRef(new THREE.Vector2(0, 0));
  const hoverValue = useRef(0);

  const geometry = useMemo(
    () => new THREE.IcosahedronGeometry(1.06, subdivisions),
    [subdivisions]
  );

  const ringGeometry = useMemo(
    () => new THREE.TorusGeometry(1.52, 0.0055, 12, 128),
    []
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uHover: { value: 0 },
      uDistortion: { value: ANIMATION_CONFIG.shader.heroDistortionIdle },
      uScrollProgress: { value: 0 },
      uColorBase: { value: new THREE.Color('#EAE5DB') },
      uColorShadow: { value: new THREE.Color('#302D29') },
      uColorAccent: { value: new THREE.Color('#C65D42') },
      uColorHighlight: { value: new THREE.Color('#F7F5F0') },
    }),
    []
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      ringGeometry.dispose();
    };
  }, [geometry, ringGeometry]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const pointer = pointerRef?.current;
    const scroll = scrollRef?.current;

    const targetX = pointer?.active ? pointer.targetX : 0;
    const targetY = pointer?.active ? pointer.targetY : 0;
    const targetHover = isHoveredRef?.current ? 1 : pointer?.active ? 0.35 : 0;

    smoothedMouse.current.x = THREE.MathUtils.damp(
      smoothedMouse.current.x,
      targetX,
      4.5,
      delta
    );
    smoothedMouse.current.y = THREE.MathUtils.damp(
      smoothedMouse.current.y,
      targetY,
      4.5,
      delta
    );
    hoverValue.current = THREE.MathUtils.damp(
      hoverValue.current,
      targetHover,
      4.0,
      delta
    );

    const heroProgress = scroll?.heroProgress ?? 0;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = elapsed;
      materialRef.current.uniforms.uMouse.value.copy(smoothedMouse.current);
      materialRef.current.uniforms.uHover.value = hoverValue.current;
      materialRef.current.uniforms.uScrollProgress.value = THREE.MathUtils.damp(
        materialRef.current.uniforms.uScrollProgress.value,
        heroProgress,
        5.0,
        delta
      );
      materialRef.current.uniforms.uDistortion.value =
        ANIMATION_CONFIG.shader.heroDistortionIdle +
        hoverValue.current * 0.075 +
        heroProgress * 0.08;
    }

    if (groupRef.current) {
      // Gentle idle floating & scroll-linked elevation
      groupRef.current.position.y =
        Math.sin(elapsed * 0.75) * 0.055 - heroProgress * 0.28;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        smoothedMouse.current.x * 0.42 + elapsed * 0.14 + heroProgress * 0.8,
        3.5,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        -smoothedMouse.current.y * 0.28 + Math.cos(elapsed * 0.5) * 0.06,
        3.5,
        delta
      );
      const scaleTarget = 1 - heroProgress * 0.12 + hoverValue.current * 0.03;
      const nextScale = THREE.MathUtils.damp(
        groupRef.current.scale.x,
        scaleTarget,
        4.0,
        delta
      );
      groupRef.current.scale.setScalar(nextScale);
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI * 0.36 + Math.sin(elapsed * 0.35) * 0.08;
      ringRef.current.rotation.y = -elapsed * 0.12 + smoothedMouse.current.x * 0.22;
      ringRef.current.rotation.z = elapsed * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={fluidVertexShader}
          fragmentShader={fluidFragmentShader}
          uniforms={uniforms}
        />
      </mesh>

      {/* Architectural brass/charcoal orbital datum ring */}
      <mesh ref={ringRef} geometry={ringGeometry}>
        <meshBasicMaterial
          color="#191919"
          transparent
          opacity={0.28}
        />
      </mesh>
    </group>
  );
}
