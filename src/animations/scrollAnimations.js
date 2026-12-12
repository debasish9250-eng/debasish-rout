import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers scroll-triggered reveals, masked image entrances,
 * and kinetic contact typography.
 */
export function initScrollAnimations() {
  gsap.utils.toArray('[data-scroll-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 26,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
    });
  });

  gsap.utils.toArray('[data-image-reveal]').forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(0% 0% 10% 0%)',
      opacity: 0.35,
      duration: 1.0,
      ease: 'power3.out',
      clearProps: 'clipPath,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    });
  });

  gsap.utils.toArray('[data-scroll-stagger-group]').forEach((group) => {
    const items = group.querySelectorAll('[data-scroll-stagger-item]');
    if (!items.length) return;

    gsap.from(items, {
      y: 22,
      opacity: 0,
      duration: 0.78,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 86%',
        once: true,
      },
    });
  });

  // Kinetic line-by-line typography reveal on Contact & section headings
  gsap.utils.toArray('[data-kinetic-group]').forEach((group) => {
    const lines = group.querySelectorAll('[data-kinetic-line]');
    if (!lines.length) return;
    gsap.from(lines, {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power4.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 84%',
        once: true,
      },
    });
  });

  const contactLines = gsap.utils.toArray('[data-contact-line]');
  if (contactLines.length) {
    gsap.from(contactLines, {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power4.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 80%',
        once: true,
      },
    });
  }
}

/**
 * Registers subtle vertical image parallax for desktop viewports.
 */
export function initParallaxAnimations() {
  gsap.utils.toArray('[data-parallax-img]').forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: -3.5 },
      {
        yPercent: 3.5,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}
