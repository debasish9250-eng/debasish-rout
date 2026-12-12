import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { InteractiveBotBadgeSVG, OrbitStarSVG } from './PlayfulSVGs';

export default function Footer({ onBackToTop }) {
  return (
    <footer className="border-t border-[#232730] py-8 md:py-10">
      <div className="editorial-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-[13px] text-[#8E95A2]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <InteractiveBotBadgeSVG />
          <span className="text-[#F2F4F0] font-medium tracking-[0.04em]">
            {PROFILE.brandMark} © {PROFILE.copyrightYear}
          </span>
          <span>{PROFILE.location}</span>
          {PROFILE.availability.confirmed && (
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.1em]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#C8F135]"
              />
              {PROFILE.availability.label}
            </span>
          )}
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline hover:text-[#C8F135] transition-colors"
            >
              Email
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline hover:text-[#3B82F6] transition-colors"
            >
              LinkedIn
            </a>
            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline hover:text-[#C8F135] transition-colors"
              >
                GitHub
              </a>
            )}
          </div>

          <button
            type="button"
            data-magnetic
            onClick={() => onBackToTop(0)}
            className="group inline-flex items-center gap-2 text-[#F2F4F0] hover:text-[#C8F135] transition-colors cursor-pointer py-1"
          >
            <OrbitStarSVG className="w-3.5 h-3.5" color="#3B82F6" />
            <span className="text-[12px] uppercase tracking-[0.12em]">
              Back to top
            </span>
            <ArrowUp
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
