import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Minimal architectural cursor for fine-pointer desktop devices.
 * Displays contextual states (lime dot, cobalt blue ring, lime project inspect disc)
 * without ever intercepting pointer clicks or accessibility.
 */
export default function CustomCursor({ disabled = false }) {
  const cursorRef = useRef(null);
  const labelRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (disabled) {
      setEnabled(false);
      return undefined;
    }

    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);
    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor || !label) return undefined;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.22, ease: 'power3.out' });

    let currentMode = 'default';

    const applyMode = (mode) => {
      if (mode === currentMode) return;
      currentMode = mode;

      if (mode === 'view') {
        gsap.to(cursor, {
          width: 56,
          height: 56,
          backgroundColor: '#C8F135',
          borderColor: '#C8F135',
          duration: 0.28,
          ease: 'power3.out',
        });
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.2 });
      } else if (mode === 'pointer') {
        gsap.to(cursor, {
          width: 28,
          height: 28,
          backgroundColor: 'transparent',
          borderColor: '#3B82F6',
          duration: 0.24,
          ease: 'power3.out',
        });
        gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
      } else {
        gsap.to(cursor, {
          width: 8,
          height: 8,
          backgroundColor: '#C8F135',
          borderColor: '#C8F135',
          duration: 0.24,
          ease: 'power3.out',
        });
        gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
      }
    };

    const onMove = (e) => {
      gsap.to(cursor, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target instanceof Element ? e.target : null;
      if (!target) {
        applyMode('default');
        return;
      }

      if (target.closest('[data-cursor="view"]')) {
        applyMode('view');
      } else if (target.closest('a, button, [data-cursor="pointer"]')) {
        applyMode('pointer');
      } else {
        applyMode('default');
      }
    };

    const onLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.2 });
    };

    const onDown = () => {
      gsap.fromTo(
        cursor,
        { scale: 0.78 },
        { scale: 1, duration: 0.42, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' }
      );
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [disabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[60] pointer-events-none w-2 h-2 rounded-full border border-[#C8F135] bg-[#C8F135] flex items-center justify-center will-change-transform"
    >
      <span
        ref={labelRef}
        className="opacity-0 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0A0B0D] select-none"
      >
        View
      </span>
    </div>
  );
}
