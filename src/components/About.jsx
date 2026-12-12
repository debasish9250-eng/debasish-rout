import { PROFILE } from '../data/profile';

export default function About() {
  const { about } = PROFILE;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#DAD8D1] py-24 md:py-36"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Portrait Placeholder / Photo Column */}
          <div className="lg:col-span-4">
            <figure>
              <div
                data-image-reveal
                className="overflow-hidden bg-[#ECE9E2] aspect-[3/4] border border-[#DAD8D1] relative flex flex-col justify-between p-6"
              >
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
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                      <span>PORTRAIT PLACEHOLDER</span>
                      <span>3:4</span>
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center text-center gap-4">
                      <div className="w-20 h-20 border border-[#DAD8D1] flex items-center justify-center">
                        <span className="font-serif-editorial italic text-[32px] text-[#191919]">
                          {PROFILE.monogram}
                        </span>
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] max-w-[22ch] leading-[1.6]">
                        Replace portraitImage in src/data/profile.js
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                      <span>{PROFILE.name.toUpperCase()}</span>
                      <span>ODISHA, IN</span>
                    </div>
                  </>
                )}
              </div>

              <figcaption className="pt-3 pb-3 border-b border-[#DAD8D1] flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                <span>{about.portraitCaption}</span>
              </figcaption>
            </figure>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7 lg:col-start-6 space-y-10 md:space-y-12">
            <div data-scroll-reveal>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-4">
                08 / About
              </p>

              <h2
                id="about-heading"
                className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.03em] font-normal text-[#191919]"
              >
                <span className="font-serif-editorial italic text-[#C65D42] pr-2">
                  Curiosity
                </span>
                {about.headline.replace(/^Curiosity\s*/i, '')}
              </h2>
            </div>

            <div
              data-scroll-reveal
              className="space-y-5 pt-6 border-t border-[#DAD8D1]"
            >
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] md:text-[16px] leading-[1.7] text-[#77756F]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Selected Capabilities */}
            <div
              data-scroll-reveal
              className="pt-6 border-t border-[#DAD8D1] grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
            >
              <p className="sm:col-span-4 text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
                Selected Capabilities
              </p>
              <ul className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14px] text-[#191919]">
                {about.selectedCapabilities.map((cap) => (
                  <li key={cap} className="inline-flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-[#C65D42] mt-2 shrink-0"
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
