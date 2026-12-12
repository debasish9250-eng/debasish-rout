import { EXPERIENCE } from '../data/experience';

export default function Experience() {
  if (!EXPERIENCE.length) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[#232730] py-24 md:py-32"
    >
      <div className="editorial-container">
        <div
          data-scroll-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 md:mb-16"
        >
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-3">
              <span className="text-[#3B82F6]">05</span> / Professional Experience
            </p>
            <h2
              id="experience-heading"
              className="text-[clamp(1.95rem,3.3vw,3rem)] leading-[1.08] tracking-[-0.03em] font-normal text-[#F2F4F0]"
            >
              Experience &amp;{' '}
              <span className="font-serif-editorial italic font-normal text-[#3B82F6]">
                professional development.
              </span>
            </h2>
          </div>
        </div>

        <div data-scroll-stagger-group className="border-t border-[#232730]">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={`${item.duration}-${idx}`}
              data-scroll-stagger-item
              className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-10 py-10 md:py-12 border-b border-[#232730]"
            >
              <div className="lg:col-span-4 space-y-2">
                <p className="text-[12px] uppercase tracking-[0.12em] text-[#8E95A2] tabular-nums">
                  {item.duration}
                </p>
                <h3 className="text-[22px] tracking-[-0.02em] font-medium text-[#F2F4F0]">
                  {item.role}
                </h3>
                <p className="text-[15px] text-[#C8F135]">
                  {item.organization}
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-4">
                  Key Responsibilities
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#232730] pt-5">
                  {item.responsibilities.map((resp, rIdx) => (
                    <li
                      key={resp}
                      className="text-[14px] leading-[1.65] text-[#8E95A2] flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1 h-1 rounded-full mt-2 shrink-0 ${
                          rIdx % 2 === 0 ? 'bg-[#C8F135]' : 'bg-[#3B82F6]'
                        }`}
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
