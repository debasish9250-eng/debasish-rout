import { SKILL_GROUPS } from '../data/skills';

export default function Skills() {
  return (
    <section
      id="expertise"
      aria-labelledby="skills-heading"
      className="border-t border-[#DAD8D1] py-24 md:py-32"
    >
      <div className="editorial-container">
        <div
          data-kinetic-group
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 md:pb-16 border-b border-[#DAD8D1]"
        >
          <div className="lg:col-span-6">
            <p
              data-scroll-reveal
              className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-3"
            >
              03 / Technical Expertise
            </p>
            <h2
              id="skills-heading"
              className="text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.05] tracking-[-0.03em] font-normal text-[#191919]"
            >
              <span className="reveal-mask">
                <span data-kinetic-line className="reveal-line pb-[0.04em]">
                  Capabilities across
                </span>
              </span>
              <span className="reveal-mask">
                <span data-kinetic-line className="reveal-line pb-[0.06em]">
                  <span className="font-serif-editorial italic font-normal text-[#C65D42]">
                    AI, systems &amp; software
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div
            data-scroll-reveal
            className="lg:col-span-4 lg:col-start-9 flex items-end"
          >
            <p className="text-[15px] leading-[1.65] text-[#77756F]">
              Tools, frameworks, and architectures applied across machine learning pipelines, Generative AI, and full-stack applications.
            </p>
          </div>
        </div>

        {/* 6-Category Swiss Typographic Matrix */}
        <div
          data-scroll-stagger-group
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#DAD8D1]"
        >
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.index}
              data-scroll-stagger-item
              className={`py-10 md:py-11 md:px-8 border-b border-[#DAD8D1] ${
                idx % 3 === 0 ? 'lg:pl-0' : ''
              } ${idx % 3 === 2 ? 'lg:pr-0' : ''} ${
                idx % 3 !== 2 ? 'lg:border-r lg:border-[#DAD8D1]' : ''
              } ${idx % 2 === 0 ? 'md:max-lg:border-r md:max-lg:border-[#DAD8D1] md:max-lg:pl-0' : 'md:max-lg:pr-0'} ${
                idx >= 3 ? 'lg:border-b-0' : ''
              } ${idx >= 4 ? 'md:max-lg:border-b-0' : ''} last:border-b-0 flex flex-col justify-between gap-7`}
            >
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
                    {group.index}
                  </span>
                  <span className="w-1.5 h-1.5 bg-[#DAD8D1]" aria-hidden="true" />
                </div>

                <h3 className="text-[20px] tracking-[-0.02em] font-medium text-[#191919]">
                  {group.title}
                </h3>
              </div>

              <ul className="border-t border-[#DAD8D1]">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="py-2 border-b border-[#DAD8D1]/70 last:border-b-0 text-[14px] text-[#191919]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
