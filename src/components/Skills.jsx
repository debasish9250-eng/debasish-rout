import { motion as Motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/skills';
import {
  ChartPulseSVG,
  CodeBracketsSVG,
  NeuralNetSVG,
  SparkPrismSVG,
  StackLayersSVG,
  TerminalToolSVG,
} from './PlayfulSVGs';

const GROUP_ICONS = [
  CodeBracketsSVG,
  NeuralNetSVG,
  SparkPrismSVG,
  StackLayersSVG,
  ChartPulseSVG,
  TerminalToolSVG,
];

export default function Skills() {
  return (
    <section
      id="expertise"
      aria-labelledby="skills-heading"
      className="border-t border-[#232730] py-24 md:py-32"
    >
      <div className="editorial-container">
        <div
          data-kinetic-group
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 md:pb-16 border-b border-[#232730]"
        >
          <div className="lg:col-span-6">
            <p
              data-scroll-reveal
              className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-3"
            >
              <span className="text-[#3B82F6]">03</span> / Technical Expertise
            </p>
            <h2
              id="skills-heading"
              className="text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.05] tracking-[-0.03em] font-normal text-[#F2F4F0]"
            >
              <span className="reveal-mask">
                <span data-kinetic-line className="reveal-line pb-[0.04em]">
                  Capabilities across
                </span>
              </span>
              <span className="reveal-mask">
                <span data-kinetic-line className="reveal-line pb-[0.06em]">
                  <span className="font-serif-editorial italic font-normal text-[#3B82F6]">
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
            <p className="text-[15px] leading-[1.65] text-[#8E95A2]">
              Tools, frameworks, and architectures applied across machine learning pipelines, Generative AI, and full-stack applications.
            </p>
          </div>
        </div>

        {/* 6-Category Swiss Typographic Matrix */}
        <div
          data-scroll-stagger-group
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#232730]"
        >
          {SKILL_GROUPS.map((group, idx) => {
            const GroupIcon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <div
                key={group.index}
                data-scroll-stagger-item
                className={`group py-10 md:py-11 md:px-8 border-b border-[#232730] ${
                  idx % 3 === 0 ? 'lg:pl-0' : ''
                } ${idx % 3 === 2 ? 'lg:pr-0' : ''} ${
                  idx % 3 !== 2 ? 'lg:border-r lg:border-[#232730]' : ''
                } ${idx % 2 === 0 ? 'md:max-lg:border-r md:max-lg:border-[#232730] md:max-lg:pl-0' : 'md:max-lg:pr-0'} ${
                  idx >= 3 ? 'lg:border-b-0' : ''
                } ${idx >= 4 ? 'md:max-lg:border-b-0' : ''} last:border-b-0 flex flex-col justify-between gap-7`}
              >
                <div>
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#8E95A2]">
                      <span className="transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6 inline-flex">
                        <GroupIcon className="w-4 h-4" />
                      </span>
                      <span>{group.index}</span>
                    </span>
                    <span
                      className={`w-1.5 h-1.5 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125 ${
                        idx % 2 === 0 ? 'bg-[#C8F135]' : 'bg-[#3B82F6]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-[20px] tracking-[-0.02em] font-medium text-[#F2F4F0] group-hover:text-[#C8F135] transition-colors duration-300">
                    {group.title}
                  </h3>
                </div>

                <ul className="border-t border-[#232730]">
                  {group.items.map((item) => (
                    <Motion.li
                      key={item}
                      whileHover={{ x: 6 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className="group/item py-2 border-b border-[#232730]/80 last:border-b-0 text-[14px] text-[#F2F4F0]/90 hover:text-[#C8F135] transition-colors flex items-center justify-between cursor-default"
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden="true"
                        className={`w-1 h-1 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity ${
                          idx % 2 === 0 ? 'bg-[#C8F135]' : 'bg-[#3B82F6]'
                        }`}
                      />
                    </Motion.li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
