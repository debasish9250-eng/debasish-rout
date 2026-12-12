import { EDUCATION } from '../data/education';
import { CERTIFICATIONS } from '../data/certifications';

export default function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-[#DAD8D1] py-24 md:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-5" data-scroll-reveal>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-3">
              06 / Education
            </p>
            <h2
              id="credentials-heading"
              className="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.1] tracking-[-0.03em] font-normal text-[#191919] mb-8"
            >
              Academic foundation
            </h2>

            <div className="border-t border-[#DAD8D1]">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="py-6 border-b border-[#DAD8D1] space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-4 text-[12px] text-[#77756F] tabular-nums">
                    <span>{edu.duration}</span>
                    <span className="text-[#191919] font-medium">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>

                  <h3 className="text-[20px] leading-[1.2] tracking-[-0.02em] font-medium text-[#191919]">
                    {edu.degree}
                  </h3>

                  <p className="text-[14px] text-[#C65D42]">
                    Specialization: {edu.specialization}
                  </p>

                  <p className="text-[14px] text-[#77756F]">
                    {edu.institution}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7" data-scroll-reveal>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-3">
              07 / Certifications
            </p>
            <h3 className="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.1] tracking-[-0.03em] font-normal text-[#191919] mb-8">
              Verified credentials
            </h3>

            <ul
              data-scroll-stagger-group
              className="border-t border-[#DAD8D1]"
            >
              {CERTIFICATIONS.map((cert, idx) => (
                <li
                  key={`${cert.issuer}-${cert.title}`}
                  data-scroll-stagger-item
                  className="grid grid-cols-1 sm:grid-cols-12 gap-y-1 sm:gap-x-4 py-4 border-b border-[#DAD8D1] items-baseline transition-colors duration-200 hover:bg-[#ECE9E2]/55 -mx-2 px-2"
                >
                  <span className="sm:col-span-4 text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
                    0{idx + 1} · {cert.issuer}
                  </span>
                  <span className="sm:col-span-8 text-[15px] text-[#191919]">
                    {cert.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
