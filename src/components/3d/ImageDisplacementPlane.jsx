import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { imageVertexShader } from '../../shaders/imageVertex';
import { imageFragmentShader } from '../../shaders/imageFragment';
import { ANIMATION_CONFIG } from '../../utils/animationConfig';

export default function ImageDisplacementPlane({
  imageSrc,
  hoveredRef,
  localPointerRef,
  scrollRef,
  onReady,
  strength = ANIMATION_CONFIG.shader.imageDisplacementStrength,
  chromatic = ANIMATION_CONFIG.shader.imageChromaticStrength,
}) {
  const { size, viewport } = useThree();
  const materialRef = useRef(null);
  const [texture, setTexture] = useState(null);

  const hoverSmooth = useRef(0);
  const mouseSmooth = useRef(new THREE.Vector2(0.5, 0.5));
  const imgResolution = useRef(new THREE.Vector2(1600, 1000));

  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1, 24, 24), []);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    loader.load(imageSrc, (loadedTex) => {
      if (!active) {
        loadedTex.dispose();
        return;
      }
      loadedTex.colorSpace = THREE.SRGBColorSpace;
      loadedTex.minFilter = THREE.LinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.generateMipmaps = false;

      if (loadedTex.image) {
        imgResolution.current.set(
          loadedTex.image.naturalWidth || loadedTex.image.width || 1600,
          loadedTex.image.naturalHeight || loadedTex.image.height || 1000
        );
      }

      setTexture(loadedTex);
      onReady?.();
    });

    return () => {
      active = false;
    };
  }, [imageSrc, onReady]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: null },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uImageResolution: { value: new THREE.Vector2(1600, 1000) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uStrength: { value: strength },
      uChromatic: { value: chromatic },
      uScrollVelocity: { value: 0 },
    }),
    [strength, chromatic]
  );

  useFrame((state, rawDelta) => {
    if (!materialRef.current || !texture) return;
    const delta = Math.min(rawDelta, 0.05);

    const targetHover = hoveredRef?.current ? 1 : 0;
    const targetMouseX = localPointerRef?.current?.x ?? 0.5;
    const targetMouseY = localPointerRef?.current?.y ?? 0.5;

    hoverSmooth.current = THREE.MathUtils.damp(
      hoverSmooth.current,
      targetHover,
      5.5,
      delta
    );
    mouseSmooth.current.x = THREE.MathUtils.damp(
      mouseSmooth.current.x,
      targetMouseX,
      6.0,
      delta
    );
    mouseSmooth.current.y = THREE.MathUtils.damp(
      mouseSmooth.current.y,
      targetMouseY,
      6.0,
      delta
    );

    const scrollVel = scrollRef?.current?.velocity ?? 0;

    materialRef.current.uniforms.uTexture.value = texture;
    materialRef.current.uniforms.uResolution.value.set(
      Math.max(1, size.width),
      Math.max(1, size.height)
    );
    materialRef.current.uniforms.uImageResolution.value.copy(
      imgResolution.current
    );
    materialRef.current.uniforms.uMouse.value.copy(mouseSmooth.current);
    materialRef.current.uniforms.uHover.value = hoverSmooth.current;
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    materialRef.current.uniforms.uScrollVelocity.value = THREE.MathUtils.damp(
      materialRef.current.uniforms.uScrollVelocity.value,
      scrollVel,
      7.0,
      delta
    );
  });

  if (!texture) return null;

  return (
    <mesh geometry={geometry} scale={[viewport.width, viewport.height, 1]}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={imageVertexShader}
        fragmentShader={imageFragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
