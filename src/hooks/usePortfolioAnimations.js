import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroAnimation } from '../animations/heroAnimation';
import {
  initParallaxAnimations,
  initScrollAnimations,
} from '../animations/scrollAnimations';
import { initMagneticInteractions } from '../animations/interactionAnimations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates GSAP entrance, scroll-triggered choreography, and magnetic
 * desktop interactions inside a scoped gsap.context with clean teardown.
 * Delays Hero entrance until `heroRevealReady` (e.g., when preloader lifts).
 */
export function usePortfolioAnimations(rootRef, heroRevealReady = true) {
  // Scroll-triggered & magnetic interactions (mount once)
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let cleanupMagnetic = () => {};
      const ctx = gsap.context(() => {
        initScrollAnimations();
        cleanupMagnetic = initMagneticInteractions(root);

        document.fonts?.ready?.then(() => {
          ScrollTrigger.refresh();
        });
      }, root);

      return () => {
        cleanupMagnetic();
        ctx.revert();
      };
    });

    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          initParallaxAnimations();
        }, root);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, [rootRef]);

  // Hero entrance timeline triggered once when preloader reveals the page
  useLayoutEffect(() => {
    if (!heroRevealReady) return undefined;
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        initHeroAnimation();
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [rootRef, heroRevealReady]);
}
