import { Suspense, lazy } from 'react';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { RESEARCH } from '../data/research';
import networkRlImg from '../assets/images/placeholder-network-rl.svg';

const ResearchWebGLStage = lazy(() => import('./3d/ResearchWebGLStage'));

export default function Research({ webglEnabled, pointerRef, scrollRef, quality }) {
  const { featured } = RESEARCH;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-[#DAD8D1] py-24 md:py-36"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <div
          data-scroll-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 md:pb-16 border-b border-[#DAD8D1]"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-3">
              04 / Research &amp; Publications
            </p>
            <h2
              id="research-heading"
              className="text-[clamp(2rem,3.8vw,3.45rem)] leading-[1.04] tracking-[-0.03em] font-normal text-[#191919]"
            >
              {RESEARCH.sectionHeadline}{' '}
              <span className="font-serif-editorial italic font-normal text-[#C65D42]">
                {RESEARCH.sectionHeadlineItalic}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-[15px] leading-[1.65] text-[#77756F]">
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
                data-cursor="pointer"
                className={`relative overflow-hidden aspect-[4/3] border border-[#DAD8D1] ${
                  webglEnabled ? 'bg-transparent' : 'bg-[#ECE9E2]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 text-[9px] uppercase tracking-[0.16em] text-[#77756F]/85 z-[2]"
                >
                  {webglEnabled ? 'NETWORK TOPOLOGY · WEBGL' : 'TOPOLOGY CONCEPT'}
                </span>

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
              <figcaption className="pt-3 pb-3 border-b border-[#DAD8D1] flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                <span>ADAPTIVE TOPOLOGY &amp; FAULT RECOVERY</span>
                <span>2025</span>
              </figcaption>
            </figure>

            {/* Research Areas */}
            <div data-scroll-reveal className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-3">
                Research Areas
              </p>
              <ul className="border-t border-[#DAD8D1]">
                {featured.researchAreas.map((area) => (
                  <li
                    key={area}
                    className="py-2.5 border-b border-[#DAD8D1]/70 text-[14px] text-[#191919] flex items-center gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-[#C65D42]"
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
              <span className="inline-block text-[11px] uppercase tracking-[0.14em] text-[#C65D42]">
                Featured Publication
              </span>
              <h3 className="text-[clamp(1.55rem,2.6vw,2.35rem)] leading-[1.14] tracking-[-0.025em] font-normal text-[#191919]">
                {featured.title}
              </h3>
            </div>

            <div
              data-scroll-reveal
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#DAD8D1]"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-1.5">
                  Publication
                </p>
                <p className="text-[15px] text-[#191919]">
                  {featured.publication}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-1.5">
                  Conference Presentation
                </p>
                <p className="text-[15px] text-[#191919]">
                  {featured.presentation}
                </p>
              </div>
            </div>

            {/* Abstract & Reference Placeholders */}
            <div data-scroll-reveal className="space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-2">
                  Abstract
                </p>
                <p className="text-[15px] leading-[1.7] text-[#77756F]">
                  {featured.abstract}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#DAD8D1]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-1">
                    Paper URL
                  </p>
                  {featured.paperUrl ? (
                    <a
                      href={featured.paperUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-[14px] text-[#191919] hover:text-[#C65D42] transition-colors"
                    >
                      <span className="link-underline">View publication</span>
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </a>
                  ) : (
                    <p className="text-[13px] text-[#77756F]">
                      Placeholder — add URL in <code>src/data/research.js</code>
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-1">
                    DOI Reference
                  </p>
                  <p className="text-[13px] text-[#77756F]">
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
                    className="inline-flex items-center gap-2.5 bg-[#191919] text-[#F4F2ED] px-5 py-3 text-[12px] uppercase tracking-[0.12em] hover:bg-[#C65D42] transition-colors"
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
