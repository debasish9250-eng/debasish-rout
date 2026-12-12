import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import heroStudyImg from '../assets/images/hero-study.jpg';
import { PROFILE } from '../data/profile';

const HeroWebGLStage = lazy(() => import('./3d/HeroWebGLStage'));

function formatLocalTime(timeZone) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(new Date());
  } catch {
    return '';
  }
}

export default function Hero({
  onExploreWork,
  webglEnabled,
  pointerRef,
  scrollRef,
  quality,
}) {
  const isHoveredRef = useRef(false);
  const [cvHint, setCvHint] = useState(false);
  const [localTime, setLocalTime] = useState(() =>
    formatLocalTime(PROFILE.timezone)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setLocalTime(formatLocalTime(PROFILE.timezone));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCvPlaceholder = () => {
    setCvHint(true);
    window.setTimeout(() => setCvHint(false), 3000);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-24 md:pt-28 lg:pt-32 pb-20 md:pb-28"
    >
      <div className="editorial-container">
        {/* Top Metadata Bar */}
        <div
          data-hero-eyebrow
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#DAD8D1] text-[11px] uppercase tracking-[0.14em] text-[#77756F]"
        >
          <span>{PROFILE.eyebrow}</span>
          <span className="tabular-nums flex items-center gap-3">
            <span>{PROFILE.location}</span>
            {localTime && (
              <>
                <span aria-hidden="true" className="text-[#DAD8D1]">
                  /
                </span>
                <span>{localTime} IST</span>
              </>
            )}
          </span>
        </div>

        {/* Expressive Editorial Headline */}
        <div className="mt-8 md:mt-10 lg:mt-12">
          <h1
            id="hero-heading"
            className="text-[clamp(2.45rem,5.9vw,5.4rem)] leading-[0.96] tracking-[-0.04em] font-normal text-[#191919] max-w-[19ch]"
          >
            {PROFILE.hero.headlineLines.map((line, index) => {
              const hasItalic =
                line.italicWord && line.text.includes(line.italicWord);
              const [beforeItalic, afterItalic] = hasItalic
                ? line.text.split(line.italicWord)
                : [line.text, ''];

              return (
                <span key={index} className="reveal-mask">
                  <span data-hero-line className="reveal-line pb-[0.06em]">
                    {hasItalic ? (
                      <>
                        {beforeItalic}
                        <span className="font-serif-editorial italic font-normal text-[#C65D42] pr-[0.04em]">
                          {line.italicWord}
                        </span>
                        {afterItalic}
                      </>
                    ) : (
                      line.text
                    )}
                  </span>
                </span>
              );
            })}
          </h1>
        </div>

        {/* Asymmetric Lower Composition */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Column: Intro, Categories, Actions & Scroll Indicator */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pb-2">
            <div data-hero-copy className="space-y-6 max-w-lg">
              <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#77756F]">
                {PROFILE.hero.intro}
              </p>

              {/* Focus Categories */}
              <ul
                aria-label="Core engineering and research focus"
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-[#DAD8D1] text-[12px] text-[#191919]"
              >
                {PROFILE.hero.categories.map((cat) => (
                  <li key={cat} className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-[#C65D42] shrink-0"
                    />
                    <span>{cat}</span>
                  </li>
                ))}
              </ul>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                <a
                  href="#work"
                  data-magnetic
                  onClick={(e) => {
                    e.preventDefault();
                    onExploreWork('#work');
                  }}
                  className="group inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] font-medium text-[#191919] hover:text-[#C65D42] transition-colors py-1"
                >
                  <span className="border-b border-[#191919] group-hover:border-[#C65D42] pb-0.5 transition-colors">
                    Selected work
                  </span>
                  <ArrowDown
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </a>

                {PROFILE.cvUrl ? (
                  <a
                    href={PROFILE.cvUrl}
                    download
                    data-magnetic
                    className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#77756F] hover:text-[#191919] transition-colors py-1"
                  >
                    <span className="link-underline">Download CV</span>
                    <ArrowDownToLine size={13} strokeWidth={1.6} />
                  </a>
                ) : (
                  <button
                    type="button"
                    data-magnetic
                    onClick={handleCvPlaceholder}
                    className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#77756F] hover:text-[#191919] transition-colors py-1 cursor-pointer"
                  >
                    <span className="link-underline">Download CV</span>
                    <ArrowDownToLine size={13} strokeWidth={1.6} />
                  </button>
                )}

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onExploreWork('#contact');
                  }}
                  className="group inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-[#77756F] hover:text-[#191919] transition-colors py-1"
                >
                  <span className="link-underline">Contact</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>

              {cvHint && (
                <p role="status" className="text-[12px] text-[#C65D42]">
                  CV placeholder — place your PDF in /public and set cvUrl in src/data/profile.js.
                </p>
              )}
            </div>

            {/* Minimal Scroll Indicator */}
            <div
              data-hero-scroll
              className="hidden lg:flex items-center gap-4 text-[11px] uppercase tracking-[0.14em] text-[#77756F]"
            >
              <span
                aria-hidden="true"
                className="relative w-px h-10 bg-[#DAD8D1] overflow-hidden"
              >
                <span
                  data-scroll-needle
                  className="absolute top-0 left-0 w-full h-1/2 bg-[#191919]"
                />
              </span>
              <span>Scroll to explore</span>
            </div>
          </div>

          {/* Right Column: Interactive WebGL Computational Sculpture */}
          <div className="lg:col-span-6 lg:col-start-7">
            <figure data-hero-stage className="relative">
              <div
                onPointerEnter={() => {
                  isHoveredRef.current = true;
                }}
                onPointerLeave={() => {
                  isHoveredRef.current = false;
                }}
                data-cursor="pointer"
                className={`relative overflow-hidden aspect-[4/3] lg:aspect-[16/11] border border-[#DAD8D1] ${
                  webglEnabled ? 'bg-transparent' : 'bg-[#ECE9E2]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 text-[9px] uppercase tracking-[0.16em] text-[#77756F]/85 z-[2]"
                >
                  {webglEnabled ? 'REALTIME · GLSL SCULPTURE' : 'COMPUTATIONAL STUDY'}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 text-[9px] uppercase tracking-[0.16em] text-[#77756F]/85 z-[2]"
                >
                  {webglEnabled ? 'MOVE POINTER' : 'STATIC FALLBACK'}
                </span>

                {webglEnabled ? (
                  <Suspense
                    fallback={
                      <img
                        src={heroStudyImg}
                        alt="Architectural travertine study fallback"
                        className="w-full h-full object-cover object-center"
                        loading="eager"
                        decoding="async"
                      />
                    }
                  >
                    <HeroWebGLStage
                      pointerRef={pointerRef}
                      scrollRef={scrollRef}
                      quality={quality}
                      isHoveredRef={isHoveredRef}
                    />
                  </Suspense>
                ) : (
                  <div data-hero-parallax className="w-full h-full scale-[1.08]">
                    <img
                      src={heroStudyImg}
                      alt="Architectural travertine study fallback"
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                )}
              </div>

              <figcaption className="flex items-center justify-between gap-4 pt-3 border-b border-[#DAD8D1] pb-3 text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                <span>
                  {webglEnabled
                    ? PROFILE.hero.figureCaption
                    : PROFILE.hero.fallbackCaption}
                </span>
                <span>{PROFILE.name.toUpperCase()}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
