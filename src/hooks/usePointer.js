import { useEffect, useRef } from 'react';

/**
 * Tracks normalized pointer position [-1, 1] and velocity in a mutable ref
 * to avoid React re-renders on high-frequency pointermove events.
 */
export function usePointer(disabled = false) {
  const pointerRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    vx: 0,
    vy: 0,
    active: false,
  });

  useEffect(() => {
    if (disabled) return undefined;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse) return undefined;

    let lastX = 0;
    let lastY = 0;

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;

      pointerRef.current.vx = nx - lastX;
      pointerRef.current.vy = ny - lastY;
      pointerRef.current.targetX = nx;
      pointerRef.current.targetY = ny;
      pointerRef.current.active = true;

      lastX = nx;
      lastY = ny;
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.targetX = 0;
      pointerRef.current.targetY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [disabled]);

  return pointerRef;
}
