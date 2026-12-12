import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { PROFILE } from '../data/profile';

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
      className="border-t border-[#DAD8D1] py-28 md:py-40"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p
              data-scroll-reveal
              className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-6"
            >
              09 / Contact
            </p>

            <h2
              id="contact-heading"
              className="text-[clamp(2.5rem,5.8vw,5rem)] leading-[0.98] tracking-[-0.035em] font-normal text-[#191919]"
            >
              <span className="reveal-mask">
                <span data-contact-line className="reveal-line pb-[0.04em]">
                  {PROFILE.contact.headlinePrefix}{' '}
                  <span className="font-serif-editorial italic font-normal text-[#C65D42] pr-[0.04em]">
                    {PROFILE.contact.headlineItalic}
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
              className="mt-8 max-w-xl text-[16px] md:text-[17px] leading-[1.65] text-[#77756F]"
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
                className="group inline-flex items-center gap-3 bg-[#191919] text-[#F4F2ED] px-6 py-3.5 text-[14px] tracking-[-0.01em] transition-colors duration-300 hover:bg-[#C65D42]"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <button
                type="button"
                data-magnetic
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 border border-[#DAD8D1] bg-transparent hover:border-[#191919] text-[#191919] px-5 py-3.5 text-[13px] tracking-[-0.01em] transition-colors duration-200 cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <Motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-2 text-[#C65D42]"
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
            </div>
          </div>

          {/* Right Column: Direct Channels & Location */}
          <div
            data-scroll-reveal
            className="lg:col-span-4 flex flex-col justify-end border-t lg:border-t-0 lg:border-l border-[#DAD8D1] pt-8 lg:pt-0 lg:pl-8"
          >
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-4">
                Direct Channels
              </p>
              <ul className="border-t border-[#DAD8D1]">
                <li className="border-b border-[#DAD8D1]">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="group flex items-center justify-between py-3 text-[14px] text-[#191919] hover:text-[#C65D42] transition-colors tabular-nums"
                  >
                    <span>{PROFILE.phone}</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#77756F] group-hover:text-[#C65D42] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>

                <li className="border-b border-[#DAD8D1]">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between py-3 text-[14px] text-[#191919] hover:text-[#C65D42] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#77756F] group-hover:text-[#C65D42] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>

                <li className="border-b border-[#DAD8D1]">
                  {PROFILE.githubUrl ? (
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between py-3 text-[14px] text-[#191919] hover:text-[#C65D42] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.5}
                        className="text-[#77756F] group-hover:text-[#C65D42] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <span className="flex items-center justify-between py-3 text-[13px] text-[#77756F]">
                      <span>{PROFILE.githubPlaceholderLabel}</span>
                    </span>
                  )}
                </li>
              </ul>
            </div>

            <div className="text-[13px] text-[#77756F] space-y-1">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
                Location
              </p>
              <p className="text-[#191919] font-medium">{PROFILE.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
