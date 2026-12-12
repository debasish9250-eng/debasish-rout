import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { BoltPulseSVG, OrbitStarSVG, PlayfulLoopUnderline } from './PlayfulSVGs';

const COPY_SPARKS = [
  { x: -30, y: -26, color: '#C8F135', shape: 'star' },
  { x: 32, y: -24, color: '#3B82F6', shape: 'bolt' },
  { x: -36, y: 10, color: '#3B82F6', shape: 'dot' },
  { x: 34, y: 14, color: '#C8F135', shape: 'star' },
  { x: 2, y: -34, color: '#C8F135', shape: 'dot' },
  { x: 6, y: 28, color: '#3B82F6', shape: 'dot' },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#232730] py-28 md:py-40"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p
              data-scroll-reveal
              className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-6"
            >
              <span className="text-[#3B82F6]">09</span> / Contact
            </p>

            <h2
              id="contact-heading"
              className="text-[clamp(2.5rem,5.8vw,5rem)] leading-[0.98] tracking-[-0.035em] font-normal text-[#F2F4F0]"
            >
              <span className="reveal-mask">
                <span data-contact-line className="reveal-line pb-[0.04em]">
                  {PROFILE.contact.headlinePrefix}{' '}
                  <span className="relative inline-block font-serif-editorial italic font-normal text-[#C8F135] pr-[0.04em]">
                    {PROFILE.contact.headlineItalic}
                    <span className="block -mt-2">
                      <PlayfulLoopUnderline color="#3B82F6" />
                    </span>
                  </span>
                </span>
              </span>
              <span className="reveal-mask">
                <span data-contact-line className="reveal-line pb-[0.06em]">
                  {PROFILE.contact.headlineSuffix}
                </span>
              </span>
            </h2>

            <p
              data-scroll-reveal
              className="mt-8 max-w-xl text-[16px] md:text-[17px] leading-[1.65] text-[#8E95A2]"
            >
              {PROFILE.contact.description}
            </p>

            {/* Primary Email Interaction */}
            <div
              data-scroll-reveal
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                data-magnetic
                className="group inline-flex items-center gap-3 bg-[#C8F135] text-[#0A0B0D] px-6 py-3.5 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300 hover:bg-[#3B82F6] hover:text-[#F2F4F0]"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <div className="relative inline-flex">
                <button
                  type="button"
                  data-magnetic
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 border border-[#232730] bg-transparent hover:border-[#3B82F6] text-[#F2F4F0] px-5 py-3.5 text-[13px] tracking-[-0.01em] transition-colors duration-200 cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <Motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                        className="inline-flex items-center gap-2 text-[#C8F135]"
                      >
                        <Check size={14} strokeWidth={1.8} />
                        <span>Copied</span>
                      </Motion.span>
                    ) : (
                      <Motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy size={14} strokeWidth={1.6} />
                        <span>Copy address</span>
                      </Motion.span>
                    )}
                  </AnimatePresence>
                </button>

                {/* Playful radial SVG spark burst on copy */}
                <AnimatePresence>
                  {copied &&
                    COPY_SPARKS.map((spark, i) => (
                      <Motion.span
                        key={i}
                        aria-hidden="true"
                        initial={{ opacity: 1, x: 0, y: 0, scale: 0.7 }}
                        animate={{
                          opacity: 0,
                          x: spark.x,
                          y: spark.y,
                          scale: spark.shape === 'dot' ? 0.25 : 1.15,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className={
                          spark.shape === 'dot'
                            ? 'pointer-events-none absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full'
                            : 'pointer-events-none absolute left-1/2 top-1/2 inline-flex'
                        }
                        style={
                          spark.shape === 'dot'
                            ? { backgroundColor: spark.color }
                            : undefined
                        }
                      >
                        {spark.shape === 'star' && (
                          <OrbitStarSVG className="w-3 h-3" color={spark.color} />
                        )}
                        {spark.shape === 'bolt' && (
                          <BoltPulseSVG className="w-3 h-3" color={spark.color} />
                        )}
                      </Motion.span>
                    ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Channels & Location */}
          <div
            data-scroll-reveal
            className="lg:col-span-4 flex flex-col justify-end border-t lg:border-t-0 lg:border-l border-[#232730] pt-8 lg:pt-0 lg:pl-8"
          >
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] mb-4">
                Direct Channels
              </p>
              <ul className="border-t border-[#232730]">
                <li className="border-b border-[#232730]">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="group flex items-center justify-between py-3 text-[14px] text-[#F2F4F0] hover:text-[#C8F135] transition-colors tabular-nums"
                  >
                    <span>{PROFILE.phone}</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#8E95A2] group-hover:text-[#C8F135] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>

                <li className="border-b border-[#232730]">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between py-3 text-[14px] text-[#F2F4F0] hover:text-[#3B82F6] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#8E95A2] group-hover:text-[#3B82F6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>

                <li className="border-b border-[#232730]">
                  {PROFILE.githubUrl ? (
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between py-3 text-[14px] text-[#F2F4F0] hover:text-[#C8F135] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.5}
                        className="text-[#8E95A2] group-hover:text-[#C8F135] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <span className="flex items-center justify-between py-3 text-[13px] text-[#8E95A2]">
                      <span>{PROFILE.githubPlaceholderLabel}</span>
                    </span>
                  )}
                </li>
              </ul>
            </div>

            <div className="text-[13px] text-[#8E95A2] space-y-1">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E95A2]">
                Location
              </p>
              <p className="text-[#F2F4F0] font-medium">{PROFILE.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
