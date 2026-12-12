import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import heroStudyImg from '../assets/images/hero-study.jpg';
import { PROFILE } from '../data/profile';
import {
  BoltPulseSVG,
  InteractiveBotBadgeSVG,
  NeuralNetSVG,
  OpticalReticleSVG,
  OrbitStarSVG,
  PlayfulLoopUnderline,
  SparkPrismSVG,
  StackLayersSVG,
} from './PlayfulSVGs';

const STATUS_MODES = [
  { Icon: NeuralNetSVG, label: 'Building intelligent systems' },
  { Icon: SparkPrismSVG, label: 'Exploring Reinforcement Learning' },
  { Icon: StackLayersSVG, label: 'Shipping Full-Stack AI' },
  { Icon: OrbitStarSVG, label: 'Open to meaningful problems' },
];

const CATEGORY_ICONS = [
  NeuralNetSVG,
  SparkPrismSVG,
  StackLayersSVG,
  OpticalReticleSVG,
];
const SCULPTURE_POPS = ['PULSE', 'SPIN', 'RIPPLE', 'MORPH'];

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
  const pulseRef = useRef(0);
  const [cvHint, setCvHint] = useState(false);
  const [statusIdx, setStatusIdx] = useState(0);
  const [sculpturePop, setSculpturePop] = useState(null);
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

  const handleSculpturePulse = () => {
    if (!webglEnabled) return;
    pulseRef.current += 1;
    const msg = SCULPTURE_POPS[pulseRef.current % SCULPTURE_POPS.length];
    setSculpturePop({ id: pulseRef.current, text: msg });
    window.setTimeout(() => {
      setSculpturePop((curr) => (curr?.id === pulseRef.current ? null : curr));
    }, 900);
  };

  const activeStatus = STATUS_MODES[statusIdx];
  const StatusIcon = activeStatus.Icon;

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
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#232730] text-[11px] uppercase tracking-[0.14em] text-[#8E95A2]"
        >
          <div className="flex items-center gap-3">
            <InteractiveBotBadgeSVG />
            <span>{PROFILE.eyebrow}</span>
          </div>
          <div className="tabular-nums flex flex-wrap items-center gap-3">
            <Motion.button
              type="button"
              onClick={() => setStatusIdx((prev) => (prev + 1) % STATUS_MODES.length)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              title="Click to cycle focus mode"
              className="inline-flex items-center gap-2 border border-[#232730] hover:border-[#C8F135] bg-[#121418] px-2.5 py-1 text-[10px] tracking-[0.1em] text-[#F2F4F0] cursor-pointer"
            >
              <StatusIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{activeStatus.label}</span>
            </Motion.button>
            <span>{PROFILE.location}</span>
            {localTime && (
              <>
                <span aria-hidden="true" className="text-[#232730]">
                  /
                </span>
                <span className="text-[#3B82F6]">{localTime} IST</span>
              </>
            )}
          </div>
        </div>

        {/* Expressive Editorial Headline */}
        <div className="mt-8 md:mt-10 lg:mt-12">
          <h1
            id="hero-heading"
            className="text-[clamp(2.45rem,5.9vw,5.4rem)] leading-[0.96] tracking-[-0.04em] font-normal text-[#F2F4F0] max-w-[19ch]"
          >
            {PROFILE.hero.headlineLines.map((line, index) => {
              const hasItalic =
                line.italicWord && line.text.includes(line.italicWord);
              const [beforeItalic, afterItalic] = hasItalic
                ? line.text.split(line.italicWord)
                : [line.text, ''];
              const italicColor =
                index === 0 ? 'text-[#C8F135]' : 'text-[#3B82F6]';

              return (
                <span key={index} className="reveal-mask">
                  <span data-hero-line className="reveal-line pb-[0.06em]">
                    {hasItalic ? (
                      <>
                        {beforeItalic}
                        <span
                          className={`relative inline-block font-serif-editorial italic font-normal ${italicColor} pr-[0.04em]`}
                        >
                          {line.italicWord}
                          {index === 2 && (
                            <span className="block -mt-2">
                              <PlayfulLoopUnderline color="#C8F135" />
                            </span>
                          )}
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
              <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#8E95A2]">
                {PROFILE.hero.intro}
              </p>

              {/* Focus Categories */}
              <ul
                aria-label="Core engineering and research focus"
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-3 border-t border-[#232730] text-[12px] text-[#F2F4F0]"
              >
                {PROFILE.hero.categories.map((cat, idx) => {
                  const CategoryIcon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
                  return (
                    <Motion.li
                      key={cat}
                      whileHover={{ x: 5 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className="group inline-flex items-center gap-2.5 cursor-default"
                    >
                      <span className="transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6 inline-flex shrink-0">
                        <CategoryIcon className="w-4 h-4" />
                      </span>
                      <span className="group-hover:text-[#C8F135] transition-colors">
                        {cat}
                      </span>
                    </Motion.li>
                  );
                })}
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
                  className="group inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] font-medium text-[#C8F135] hover:text-[#F2F4F0] transition-colors py-1"
                >
                  <span className="border-b border-[#C8F135] group-hover:border-[#F2F4F0] pb-0.5 transition-colors">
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
                    className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#8E95A2] hover:text-[#3B82F6] transition-colors py-1"
                  >
                    <span className="link-underline">Download CV</span>
                    <ArrowDownToLine size={13} strokeWidth={1.6} />
                  </a>
                ) : (
                  <button
                    type="button"
                    data-magnetic
                    onClick={handleCvPlaceholder}
                    className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#8E95A2] hover:text-[#3B82F6] transition-colors py-1 cursor-pointer"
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
                  className="group inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-[#8E95A2] hover:text-[#F2F4F0] transition-colors py-1"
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
                <p role="status" className="text-[12px] text-[#C8F135]">
                  CV placeholder — place your PDF in /public and set cvUrl in src/data/profile.js.
                </p>
              )}
            </div>

            {/* Minimal Scroll Indicator */}
            <div
              data-hero-scroll
              className="hidden lg:flex items-center gap-4 text-[11px] uppercase tracking-[0.14em] text-[#8E95A2]"
            >
              <span
                aria-hidden="true"
                className="relative w-px h-10 bg-[#232730] overflow-hidden"
              >
                <span
                  data-scroll-needle
                  className="absolute top-0 left-0 w-full h-1/2 bg-[#C8F135]"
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
                onClick={handleSculpturePulse}
                data-cursor="pointer"
                className={`relative overflow-hidden aspect-[4/3] lg:aspect-[16/11] border border-[#232730] hover:border-[#3B82F6]/60 transition-colors duration-300 ${
                  webglEnabled ? 'bg-transparent cursor-pointer' : 'bg-[#121418]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 text-[9px] uppercase tracking-[0.16em] text-[#8E95A2] z-[2]"
                >
                  {webglEnabled ? 'REALTIME · GLSL SCULPTURE' : 'COMPUTATIONAL STUDY'}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 text-[9px] uppercase tracking-[0.16em] text-[#3B82F6] z-[2]"
                >
                  {webglEnabled ? 'MOVE OR CLICK TO PULSE' : 'STATIC FALLBACK'}
                </span>

                <AnimatePresence>
                  {sculpturePop && (
                    <Motion.span
                      key={sculpturePop.id}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 10, scale: 0.85 }}
                      animate={{ opacity: 1, y: -4, scale: 1 }}
                      exit={{ opacity: 0, y: -18, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="pointer-events-none absolute bottom-3 left-3 z-[3] bg-[#C8F135] text-[#0A0B0D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-1.5"
                    >
                      <BoltPulseSVG className="w-3 h-3" color="#0A0B0D" />
                      <span>{sculpturePop.text}</span>
                    </Motion.span>
                  )}
                </AnimatePresence>

                {webglEnabled ? (
                  <Suspense
                    fallback={
                      <img
                        src={heroStudyImg}
                        alt="Architectural travertine study fallback"
                        className="w-full h-full object-cover object-center opacity-80"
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
                      pulseRef={pulseRef}
                    />
                  </Suspense>
                ) : (
                  <div data-hero-parallax className="w-full h-full scale-[1.08]">
                    <img
                      src={heroStudyImg}
                      alt="Architectural travertine study fallback"
                      className="w-full h-full object-cover object-center opacity-80"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                )}
              </div>

              <figcaption className="flex items-center justify-between gap-4 pt-3 border-b border-[#232730] pb-3 text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
                <span>
                  {webglEnabled
                    ? PROFILE.hero.figureCaption
                    : PROFILE.hero.fallbackCaption}
                </span>
                <span className="text-[#C8F135]">{PROFILE.name.toUpperCase()}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
