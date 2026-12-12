import { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { noiseVertexShader } from '../../shaders/noiseVertex';
import { noiseFragmentShader } from '../../shaders/noiseFragment';
import { ANIMATION_CONFIG } from '../../utils/animationConfig';

export default function ShaderBackground({
  scrollRef,
  opacity = ANIMATION_CONFIG.shader.grainOpacity,
}) {
  const { size } = useThree();
  const materialRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: opacity },
      uScrollProgress: { value: 0 },
    }),
    [opacity]
  );

  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    materialRef.current.uniforms.uOpacity.value = opacity;
    materialRef.current.uniforms.uScrollProgress.value =
      scrollRef?.current?.progress ?? 0;
  });

  if (size.width === 0) return null;

  return (
    <Suspense fallback={null}>
      <mesh geometry={geometry} frustumCulled={false} renderOrder={-10}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={noiseVertexShader}
          fragmentShader={noiseFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
    </Suspense>
  );
}
