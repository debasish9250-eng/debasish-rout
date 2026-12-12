import gsap from 'gsap';

/**
 * Attaches subtle desktop-only magnetic pointer attraction to elements
 * marked with [data-magnetic]. Returns a cleanup callback.
 */
export function initMagneticInteractions(root) {
  if (!root) return () => {};

  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  if (isCoarse) return () => {};

  const elements = Array.from(root.querySelectorAll('[data-magnetic]'));
  const cleanups = [];

  elements.forEach((el) => {
    const strength = Number(el.dataset.magneticStrength || 0.24);
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(Math.max(-10, Math.min(10, relX * strength)));
      yTo(Math.max(-8, Math.min(8, relY * strength)));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
