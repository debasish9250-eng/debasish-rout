import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Supports external scroll locking (e.g. during preloader) and respects prefers-reduced-motion.
 */
export function useLenisScroll(locked = false) {
  const lenisRef = useRef(null);
  const lockedRef = useRef(locked);

  useEffect(() => {
    lockedRef.current = locked;
    if (locked) {
      lenisRef.current?.stop?.();
    } else {
      lenisRef.current?.start?.();
    }
  }, [locked]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    if (lockedRef.current) {
      lenis.stop();
    }

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = (target) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (lenisRef.current && !prefersReducedMotion) {
      lenisRef.current.scrollTo(target, { offset: -64 });
      return;
    }

    if (target === 0 || target === '#top') {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }

    if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return { lenisRef, scrollToTarget };
}
