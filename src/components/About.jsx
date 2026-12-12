import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { SignalWaveSVG, WaveSignalBadgeSVG } from './PlayfulSVGs';

export default function About() {
  const { about } = PROFILE;
  const [waveActive, setWaveActive] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#232730] py-24 md:py-36"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-4">
            <figure>
              <div
                data-image-reveal
                onMouseEnter={() => setWaveActive(true)}
                onMouseLeave={() => setWaveActive(false)}
                onClick={() => setWaveActive((prev) => !prev)}
                className="group overflow-hidden bg-[#121418] aspect-[3/4] border border-[#232730] hover:border-[#C8F135]/60 transition-colors duration-300 relative flex flex-col justify-between p-6 cursor-pointer"
              >
                <Motion.div
                  aria-hidden="true"
                  animate={
                    waveActive
                      ? { rotate: [0, 18, -12, 18, 0], scale: [1, 1.15, 1] }
                      : { rotate: 0, scale: 1 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-3 right-3 z-[3] bg-[#0A0B0D]/90 border border-[#232730] px-2.5 py-1 text-[12px] text-[#F2F4F0] inline-flex items-center gap-1.5 select-none"
                >
                  <WaveSignalBadgeSVG className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-[0.12em] text-[#C8F135]">
                    Hello
                  </span>
                </Motion.div>
                {about.portraitImage ? (
                  <div data-parallax-img className="absolute inset-0 scale-[1.08]">
                    <img
                      src={about.portraitImage}
                      alt={`Portrait of ${PROFILE.name}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
                      <span>PORTRAIT PLACEHOLDER</span>
                      <span>3:4</span>
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center text-center gap-4">
                      <div className="w-20 h-20 border border-[#232730] flex items-center justify-center">
                        <span className="font-serif-editorial italic text-[32px] text-[#C8F135]">
                          {PROFILE.monogram}
                        </span>
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] max-w-[22ch] leading-[1.6]">
                        Replace portraitImage in src/data/profile.js
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
                      <span>{PROFILE.name.toUpperCase()}</span>
                      <span>ODISHA, IN</span>
                    </div>
                  </>
                )}
              </div>

              <figcaption className="pt-3 pb-3 border-b border-[#232730] flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
                <span>{about.portraitCaption}</span>
                <span className="text-[#3B82F6]">PORTRAIT</span>
              </figcaption>
            </figure>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7 lg:col-start-6 space-y-10 md:space-y-12">
            <div data-scroll-reveal>
              <div className="flex items-center justify-between gap-4 mb-4">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2]">
                  <span className="text-[#C8F135]">08</span> / About
                </p>
                <SignalWaveSVG className="w-20 h-4" />
              </div>

              <h2
                id="about-heading"
                className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.03em] font-normal text-[#F2F4F0]"
              >
                <span className="font-serif-editorial italic text-[#C8F135] pr-2">
                  Curiosity
                </span>
                {about.headline.replace(/^Curiosity\s*/i, '')}
              </h2>
            </div>

            <div
              data-scroll-reveal
              className="space-y-5 pt-6 border-t border-[#232730]"
            >
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] md:text-[16px] leading-[1.7] text-[#8E95A2]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Selected Capabilities */}
            <div
              data-scroll-reveal
              className="pt-6 border-t border-[#232730] grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
            >
              <p className="sm:col-span-4 text-[11px] uppercase tracking-[0.14em] text-[#8E95A2]">
                Selected Capabilities
              </p>
              <ul className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14px] text-[#F2F4F0]">
                {about.selectedCapabilities.map((cap, idx) => (
                  <li key={cap} className="inline-flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className={`w-1 h-1 rounded-full mt-2 shrink-0 ${
                        idx % 2 === 0 ? 'bg-[#C8F135]' : 'bg-[#3B82F6]'
                      }`}
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
