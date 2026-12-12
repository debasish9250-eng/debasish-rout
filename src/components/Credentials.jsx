import { motion as Motion } from 'motion/react';
import { EDUCATION } from '../data/education';
import { CERTIFICATIONS } from '../data/certifications';
import { AwardSealSVG, DegreeCapSVG } from './PlayfulSVGs';

export default function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-[#232730] py-24 md:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-5" data-scroll-reveal>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-3">
              <span className="text-[#C8F135]">06</span> / Education
            </p>
            <h2
              id="credentials-heading"
              className="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.1] tracking-[-0.03em] font-normal text-[#F2F4F0] mb-8"
            >
              Academic foundation
            </h2>

            <div className="border-t border-[#232730]">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="py-6 border-b border-[#232730] space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-4 text-[12px] text-[#8E95A2] tabular-nums">
                    <span>{edu.duration}</span>
                    <span className="text-[#C8F135] font-medium">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>

                  <h3 className="text-[20px] leading-[1.2] tracking-[-0.02em] font-medium text-[#F2F4F0] flex items-center gap-2.5">
                    <DegreeCapSVG className="w-5 h-5 shrink-0" />
                    <span>{edu.degree}</span>
                  </h3>

                  <p className="text-[14px] text-[#3B82F6]">
                    Specialization: {edu.specialization}
                  </p>

                  <p className="text-[14px] text-[#8E95A2]">
                    {edu.institution}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7" data-scroll-reveal>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-3">
              <span className="text-[#3B82F6]">07</span> / Certifications
            </p>
            <h3 className="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.1] tracking-[-0.03em] font-normal text-[#F2F4F0] mb-8">
              Verified credentials
            </h3>

            <ul
              data-scroll-stagger-group
              className="border-t border-[#232730]"
            >
              {CERTIFICATIONS.map((cert, idx) => (
                <Motion.li
                  key={`${cert.issuer}-${cert.title}`}
                  data-scroll-stagger-item
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 25 }}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-y-1 sm:gap-x-4 py-4 border-b border-[#232730] items-baseline transition-colors duration-200 hover:bg-[#121418] -mx-2 px-2 cursor-default"
                >
                  <span className="sm:col-span-4 text-[11px] uppercase tracking-[0.14em] text-[#8E95A2]">
                    <span className={idx % 2 === 0 ? 'text-[#C8F135]' : 'text-[#3B82F6]'}>
                      0{idx + 1}
                    </span>{' '}
                    · {cert.issuer}
                  </span>
                  <span className="sm:col-span-8 text-[15px] text-[#F2F4F0] group-hover:text-[#C8F135] transition-colors flex items-center justify-between gap-2">
                    <span>{cert.title}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex shrink-0">
                      <AwardSealSVG className="w-4 h-4" />
                    </span>
                  </span>
                </Motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
