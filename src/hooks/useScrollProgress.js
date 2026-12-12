import { useEffect, useRef } from 'react';

/**
 * Tracks normalized document scroll progress [0, 1] and smoothed scroll velocity
 * in a mutable ref for frame-loop shader uniforms without triggering re-renders.
 */
export function useScrollProgress() {
  const scrollRef = useRef({
    progress: 0,
    heroProgress: 0,
    velocity: 0,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const update = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const currentY = window.scrollY;
      const heroHeight = Math.max(1, window.innerHeight * 0.9);

      scrollRef.current.progress = Math.min(1, Math.max(0, currentY / maxScroll));
      scrollRef.current.heroProgress = Math.min(1, Math.max(0, currentY / heroHeight));
      scrollRef.current.velocity = (currentY - lastScrollY) / dt;

      lastScrollY = currentY;
      lastTime = now;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return scrollRef;
}
