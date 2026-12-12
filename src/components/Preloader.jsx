import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/profile';
import heroStudyImg from '../assets/images/hero-study.jpg';

const CRITICAL_IMAGES = [heroStudyImg];
const MAX_WAIT_MS = 3500;
const MIN_DISPLAY_MS = 950;

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    const finish = () => resolve();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = src;
    if (img.complete) finish();
  });
}

/**
 * Editorial full-screen opening preloader for Debasish Rout.
 * Tracks real font, critical asset, and WebGL readiness without blocking indefinitely,
 * animating the 000% -> 100% counter & hairline progress bar via GSAP.
 */
export default function Preloader({
  webglEnabled,
  webglReady,
  onRevealStart,
  onComplete,
}) {
  const rootRef = useRef(null);
  const topLeftRef = useRef(null);
  const topRightRef = useRef(null);
  const bottomLeftRef = useRef(null);
  const bottomRightRef = useRef(null);
  const counterNumRef = useRef(null);
  const progressBarRef = useRef(null);
  const phraseRef = useRef(null);
  const centerWrapRef = useRef(null);

  const counterProxy = useRef({ value: 0 });
  const targetProgress = useRef(12);
  const hasExitedRef = useRef(false);
  const entranceDoneRef = useRef(false);
  const readinessDoneRef = useRef(false);
  const mountTimeRef = useRef(0);

  const webglReadyRef = useRef(webglReady || !webglEnabled);
  useEffect(() => {
    if (webglReady || !webglEnabled) {
      webglReadyRef.current = true;
    }
  }, [webglReady, webglEnabled]);

  // Lock native scroll while preloader is active (Lenis lock is managed in App)
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    counterProxy.current.value = 0;
    targetProgress.current = 12;
    hasExitedRef.current = false;
    entranceDoneRef.current = false;
    readinessDoneRef.current = false;
    mountTimeRef.current = performance.now();
    let isDisposed = false;
    let progressTween = null;
    let exitTl = null;
    let pollTimer = null;

    const updateDomFromProxy = () => {
      const val = Math.min(100, Math.round(counterProxy.current.value));
      if (counterNumRef.current) {
        counterNumRef.current.textContent = String(val).padStart(3, '0');
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(
          1,
          counterProxy.current.value / 100
        )})`;
      }
    };

    const tweenCounterTo = (nextVal, duration = 0.55, onFinish) => {
      if (isDisposed) return;
      if (nextVal <= targetProgress.current && nextVal < 100) return;
      targetProgress.current = Math.max(targetProgress.current, nextVal);

      progressTween?.kill();
      progressTween = gsap.to(counterProxy.current, {
        value: targetProgress.current,
        duration,
        ease: 'power2.out',
        onUpdate: updateDomFromProxy,
        onComplete: onFinish,
      });
    };

    const runExitSequence = () => {
      if (isDisposed || hasExitedRef.current) return;
      hasExitedRef.current = true;

      if (bottomRightRef.current) {
        bottomRightRef.current.textContent = `READY — ${PROFILE.copyrightYear}.`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.backgroundColor = '#C65D42';
      }

      exitTl = gsap.timeline({
        onComplete: () => {
          if (!isDisposed) {
            document.body.style.overflow = '';
            onComplete?.();
          }
        },
      });

      exitTl
        .to({}, { duration: 0.24 })
        .to(
          [
            centerWrapRef.current,
            topLeftRef.current,
            topRightRef.current,
            bottomLeftRef.current,
            bottomRightRef.current,
          ],
          {
            y: -14,
            opacity: 0,
            duration: 0.42,
            stagger: 0.03,
            ease: 'power3.in',
          }
        )
        .add(() => {
          onRevealStart?.();
        }, '-=0.14')
        .to(
          root,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.88,
            ease: 'power4.inOut',
          },
          '-=0.1'
        );
    };

    const tryComplete = () => {
      if (
        isDisposed ||
        hasExitedRef.current ||
        !entranceDoneRef.current ||
        !readinessDoneRef.current
      ) {
        return;
      }

      const elapsed = performance.now() - mountTimeRef.current;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

      window.setTimeout(() => {
        if (isDisposed || hasExitedRef.current) return;
        tweenCounterTo(100, 0.52, runExitSequence);
      }, remaining);
    };

    const ctx = gsap.context(() => {
      gsap.set(root, { clipPath: 'inset(0% 0% 0% 0%)' });
      updateDomFromProxy();

      const introTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          entranceDoneRef.current = true;
          tryComplete();
        },
      });

      introTl
        .from([topLeftRef.current, topRightRef.current], {
          y: 12,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
        })
        .from(
          counterNumRef.current?.parentElement,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
          },
          '-=0.35'
        )
        .from(
          phraseRef.current,
          {
            yPercent: 105,
            opacity: 0,
            letterSpacing: '0.04em',
            duration: 0.7,
            ease: 'power4.out',
          },
          '-=0.45'
        )
        .from(
          [bottomLeftRef.current, bottomRightRef.current],
          {
            y: 10,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
          },
          '-=0.45'
        );

      tweenCounterTo(24, 0.5);
    }, root);

    let fontsDone = false;
    let imagesDone = false;

    const advanceReadiness = () => {
      if (isDisposed || hasExitedRef.current) return;
      let score = 24;
      if (fontsDone) score += 26;
      if (imagesDone) score += 32;
      if (webglReadyRef.current) score += 14;

      tweenCounterTo(Math.min(96, score), 0.45);

      if (fontsDone && imagesDone && webglReadyRef.current) {
        readinessDoneRef.current = true;
        tryComplete();
      }
    };

    const fontPromise = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();
    fontPromise.then(() => {
      fontsDone = true;
      advanceReadiness();
    });

    Promise.all(CRITICAL_IMAGES.map(loadImage)).then(() => {
      imagesDone = true;
      advanceReadiness();
    });

    pollTimer = window.setInterval(() => {
      if (webglReadyRef.current) {
        advanceReadiness();
        if (readinessDoneRef.current) {
          window.clearInterval(pollTimer);
        }
      }
    }, 80);

    const safetyTimeout = window.setTimeout(() => {
      if (isDisposed || hasExitedRef.current) return;
      fontsDone = true;
      imagesDone = true;
      webglReadyRef.current = true;
      entranceDoneRef.current = true;
      readinessDoneRef.current = true;
      tweenCounterTo(100, 0.4, runExitSequence);
    }, MAX_WAIT_MS);

    return () => {
      isDisposed = true;
      window.clearInterval(pollTimer);
      window.clearTimeout(safetyTimeout);
      progressTween?.kill();
      exitTl?.kill();
      ctx.revert();
    };
  }, [onComplete, onRevealStart, webglEnabled]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Debasish Rout portfolio"
      className="fixed inset-0 z-[70] bg-[#F4F2ED] text-[#191919] flex flex-col justify-between px-6 sm:px-10 md:px-16 py-7 sm:py-10 select-none"
    >
      {/* Top Bar */}
      <div className="flex items-baseline justify-between gap-4 border-b border-[#DAD8D1] pb-5">
        <span
          ref={topLeftRef}
          className="text-[13px] sm:text-[14px] font-medium tracking-[0.06em] uppercase"
        >
          {PROFILE.brandMark}
        </span>

        <span
          ref={topRightRef}
          className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] tabular-nums"
        >
          PORTFOLIO — {PROFILE.copyrightYear}
        </span>
      </div>

      {/* Center Percentage Counter, Progress Line & Phrase */}
      <div
        ref={centerWrapRef}
        className="w-full max-w-2xl mx-auto flex flex-col items-start sm:items-center text-left sm:text-center my-auto py-8"
      >
        <div className="flex items-baseline gap-1.5 sm:gap-2">
          <span
            ref={counterNumRef}
            className="text-[clamp(4rem,13vw,9.25rem)] leading-[0.88] tracking-[-0.055em] font-normal tabular-nums text-[#191919]"
          >
            000
          </span>
          <span className="font-serif-editorial italic text-[clamp(1.75rem,4vw,3.25rem)] text-[#C65D42] leading-none">
            %
          </span>
        </div>

        {/* Synchronized Horizontal Hairline Progress */}
        <div
          aria-hidden="true"
          className="mt-7 sm:mt-9 w-full max-w-md h-px bg-[#DAD8D1] overflow-hidden relative"
        >
          <div
            ref={progressBarRef}
            className="w-full h-full bg-[#191919] origin-left will-change-transform transition-colors duration-300"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* Masked Supporting Headline */}
        <div className="mt-6 sm:mt-7 overflow-hidden">
          <p
            ref={phraseRef}
            className="text-[clamp(1.2rem,2.4vw,1.7rem)] leading-[1.2] tracking-[-0.02em] text-[#191919]"
          >
            Crafting{' '}
            <span className="font-serif-editorial italic text-[#C65D42] pr-0.5">
              intelligent
            </span>{' '}
            experiences.
          </p>
        </div>
      </div>

      {/* Bottom Metadata Strip */}
      <div className="flex items-center justify-between gap-4 border-t border-[#DAD8D1] pt-5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
        <span ref={bottomLeftRef}>LOADING EXPERIENCE.</span>
        <span ref={bottomRightRef} className="tabular-nums">
          INITIALIZING PORTFOLIO.
        </span>
      </div>
    </div>
  );
}
