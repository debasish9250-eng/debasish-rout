import gsap from 'gsap';

/**
 * Choreographs the initial hero entrance timeline and scroll indicator loop.
 */
export function initHeroAnimation() {
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
  });

  tl.from('[data-nav-entrance]', {
    y: -14,
    opacity: 0,
    duration: 0.72,
    clearProps: 'transform,opacity',
  })
    .from(
      '[data-hero-eyebrow]',
      {
        y: 12,
        opacity: 0,
        duration: 0.68,
        clearProps: 'transform,opacity',
      },
      '-=0.42'
    )
    .from(
      '[data-hero-line]',
      {
        yPercent: 108,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      },
      '-=0.42'
    )
    .from(
      '[data-hero-copy]',
      {
        y: 20,
        opacity: 0,
        duration: 0.78,
        clearProps: 'transform,opacity',
      },
      '-=0.55'
    )
    .from(
      '[data-hero-stage]',
      {
        clipPath: 'inset(6% 0% 0% 0%)',
        opacity: 0,
        duration: 1.05,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
      },
      '-=0.72'
    )
    .from(
      '[data-hero-scroll]',
      {
        opacity: 0,
        y: 10,
        duration: 0.65,
        clearProps: 'transform,opacity',
      },
      '-=0.45'
    );

  gsap.fromTo(
    '[data-scroll-needle]',
    { yPercent: -100 },
    {
      yPercent: 200,
      duration: 2.1,
      ease: 'power2.inOut',
      repeat: -1,
    }
  );

  return tl;
}
