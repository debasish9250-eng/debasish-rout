import { Suspense, lazy, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { RESEARCH } from '../data/research';
import networkRlImg from '../assets/images/placeholder-network-rl.svg';
import { BoltPulseSVG, OrbitStarSVG } from './PlayfulSVGs';

const ResearchWebGLStage = lazy(() => import('./3d/ResearchWebGLStage'));

export default function Research({ webglEnabled, pointerRef, scrollRef, quality }) {
  const { featured } = RESEARCH;
  const pulseRef = useRef(0);
  const [pulsePop, setPulsePop] = useState(null);

  const handleTopologyClick = () => {
    if (!webglEnabled) return;
    pulseRef.current += 1;
    const id = pulseRef.current;
    setPulsePop({ id });
    window.setTimeout(() => {
      setPulsePop((curr) => (curr?.id === id ? null : curr));
    }, 850);
  };

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-[#232730] py-24 md:py-36"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <div
          data-scroll-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 md:pb-16 border-b border-[#232730]"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-3">
              <span className="text-[#C8F135]">04</span> / Research &amp; Publications
            </p>
            <h2
              id="research-heading"
              className="text-[clamp(2rem,3.8vw,3.45rem)] leading-[1.04] tracking-[-0.03em] font-normal text-[#F2F4F0]"
            >
              {RESEARCH.sectionHeadline}{' '}
              <span className="font-serif-editorial italic font-normal text-[#C8F135]">
                {RESEARCH.sectionHeadlineItalic}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-[15px] leading-[1.65] text-[#8E95A2]">
              Peer-reviewed exploration in Reinforcement Learning and autonomous fault-tolerant network architectures.
            </p>
          </div>
        </div>

        {/* Publication Monograph + Network Topology WebGL Canvas */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Interactive Network Particle Visualization */}
          <div className="lg:col-span-5">
            <figure data-scroll-reveal>
              <div
                onClick={handleTopologyClick}
                data-cursor="pointer"
                className={`relative overflow-hidden aspect-[4/3] border border-[#232730] hover:border-[#3B82F6]/70 transition-colors duration-300 ${
                  webglEnabled ? 'bg-transparent cursor-pointer' : 'bg-[#121418]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 text-[9px] uppercase tracking-[0.16em] text-[#3B82F6] z-[2]"
                >
                  {webglEnabled ? 'NETWORK TOPOLOGY · WEBGL' : 'TOPOLOGY CONCEPT'}
                </span>
                {webglEnabled && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 text-[9px] uppercase tracking-[0.16em] text-[#C8F135]/85 z-[2]"
                  >
                    CLICK TO PULSE
                  </span>
                )}

                <AnimatePresence>
                  {pulsePop && (
                    <Motion.span
                      key={pulsePop.id}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 10, scale: 0.85 }}
                      animate={{ opacity: 1, y: -4, scale: 1 }}
                      exit={{ opacity: 0, y: -16, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="pointer-events-none absolute bottom-3 left-3 z-[3] bg-[#3B82F6] text-[#F2F4F0] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-1.5"
                    >
                      <BoltPulseSVG className="w-3 h-3" color="#C8F135" />
                      <span>Signal Sent</span>
                    </Motion.span>
                  )}
                </AnimatePresence>

                {webglEnabled ? (
                  <Suspense
                    fallback={
                      <img
                        src={networkRlImg}
                        alt="Autonomous network topology diagram"
                        className="w-full h-full object-cover"
                      />
                    }
                  >
                    <ResearchWebGLStage
                      pointerRef={pointerRef}
                      scrollRef={scrollRef}
                      quality={quality}
                      pulseRef={pulseRef}
                    />
                  </Suspense>
                ) : (
                  <img
                    src={networkRlImg}
                    alt="Autonomous network topology diagram"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <figcaption className="pt-3 pb-3 border-b border-[#232730] flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
                <span>ADAPTIVE TOPOLOGY &amp; FAULT RECOVERY</span>
                <span className="text-[#C8F135]">2025</span>
              </figcaption>
            </figure>

            {/* Research Areas */}
            <div data-scroll-reveal className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-3">
                Research Areas
              </p>
              <ul className="border-t border-[#232730]">
                {featured.researchAreas.map((area, idx) => (
                  <li
                    key={area}
                    className="py-2.5 border-b border-[#232730]/80 text-[14px] text-[#F2F4F0] flex items-center gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1 h-1 rounded-full ${
                        idx % 2 === 0 ? 'bg-[#C8F135]' : 'bg-[#3B82F6]'
                      }`}
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Featured Publication Editorial Details */}
          <div className="lg:col-span-7 space-y-8">
            <div data-scroll-reveal className="space-y-4">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#3B82F6]">
                <OrbitStarSVG className="w-3.5 h-3.5" color="#C8F135" />
                <span>Featured Publication</span>
              </span>
              <h3 className="text-[clamp(1.55rem,2.6vw,2.35rem)] leading-[1.14] tracking-[-0.025em] font-normal text-[#F2F4F0]">
                {featured.title}
              </h3>
            </div>

            <div
              data-scroll-reveal
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#232730]"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-1.5">
                  Publication
                </p>
                <p className="text-[15px] text-[#C8F135]">
                  {featured.publication}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-1.5">
                  Conference Presentation
                </p>
                <p className="text-[15px] text-[#F2F4F0]">
                  {featured.presentation}
                </p>
              </div>
            </div>

            {/* Abstract & Reference Placeholders */}
            <div data-scroll-reveal className="space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-2">
                  Abstract
                </p>
                <p className="text-[15px] leading-[1.7] text-[#8E95A2]">
                  {featured.abstract}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#232730]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-1">
                    Paper URL
                  </p>
                  {featured.paperUrl ? (
                    <a
                      href={featured.paperUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-[14px] text-[#F2F4F0] hover:text-[#C8F135] transition-colors"
                    >
                      <span className="link-underline">View publication</span>
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </a>
                  ) : (
                    <p className="text-[13px] text-[#8E95A2]">
                      Placeholder — add URL in <code className="text-[#3B82F6]">src/data/research.js</code>
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-1">
                    DOI Reference
                  </p>
                  <p className="text-[13px] text-[#8E95A2]">
                    {featured.doi || 'Placeholder — add DOI in src/data/research.js'}
                  </p>
                </div>
              </div>

              {/* Conditional Download Paper button — shown only when paperFileUrl is supplied */}
              {featured.paperFileUrl && (
                <div className="pt-2">
                  <a
                    href={featured.paperFileUrl}
                    download
                    data-magnetic
                    className="inline-flex items-center gap-2.5 bg-[#C8F135] text-[#0A0B0D] px-5 py-3 text-[12px] uppercase tracking-[0.12em] font-medium hover:bg-[#3B82F6] hover:text-[#F2F4F0] transition-colors"
                  >
                    <span>Download paper</span>
                    <ArrowDownToLine size={14} strokeWidth={1.6} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
