import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigate, lenisRef }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [cvNoticeOpen, setCvNoticeOpen] = useState(false);
  const [brandHovered, setBrandHovered] = useState(false);
  const scrollLineRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      if (scrollLineRef.current) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        scrollLineRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop?.();
    } else {
      document.body.style.overflow = '';
      lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start?.();
    };
  }, [mobileOpen, lenisRef]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href === '#home' ? 0 : href);
  };

  const handleCvPlaceholderClick = () => {
    setCvNoticeOpen(true);
    window.setTimeout(() => setCvNoticeOpen(false), 3200);
  };

  return (
    <>
      <header
        data-nav-entrance
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 bg-[#0A0B0D] ${
          scrolled ? 'border-b border-[#232730]' : 'border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="editorial-container h-16 md:h-[72px] flex items-center justify-between gap-4"
        >
          {/* Left: Playful Brand Wordmark */}
          <a
            href="#home"
            aria-label={PROFILE.brandMark}
            onClick={(e) => handleLinkClick(e, '#home')}
            onMouseEnter={() => setBrandHovered(true)}
            onMouseLeave={() => setBrandHovered(false)}
            className="text-[13px] sm:text-[14px] font-medium tracking-[0.06em] uppercase text-[#F2F4F0] hover:text-[#C8F135] transition-colors shrink-0 inline-flex items-center"
          >
            {PROFILE.brandMark.split('').map((char, idx) => (
              <Motion.span
                key={idx}
                aria-hidden="true"
                animate={
                  brandHovered
                    ? { y: [0, -3, 0] }
                    : { y: 0 }
                }
                transition={{
                  duration: 0.35,
                  delay: idx * 0.018,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </Motion.span>
            ))}
          </a>

          {/* Center: Minimal Navigation Links */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`link-underline text-[13px] tracking-[-0.01em] transition-colors duration-200 ${
                      isActive
                        ? 'text-[#F2F4F0] font-medium'
                        : 'text-[#8E95A2] hover:text-[#F2F4F0]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-[#C8F135]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Availability (if confirmed), Download CV & Mobile Toggle */}
          <div className="flex items-center gap-4 sm:gap-5 relative">
            {PROFILE.availability.confirmed && (
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="hidden xl:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#8E95A2] hover:text-[#F2F4F0] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#C8F135] availability-dot"
                />
                <span>{PROFILE.availability.label}</span>
              </a>
            )}

            {PROFILE.cvUrl ? (
              <a
                href={PROFILE.cvUrl}
                download
                data-magnetic
                className="hidden sm:inline-flex items-center gap-2 border border-[#232730] hover:border-[#C8F135] px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-medium text-[#F2F4F0] hover:text-[#C8F135] transition-colors"
              >
                <span>Download CV</span>
                <ArrowDownToLine size={13} strokeWidth={1.6} />
              </a>
            ) : (
              <button
                type="button"
                data-magnetic
                onClick={handleCvPlaceholderClick}
                className="hidden sm:inline-flex items-center gap-2 border border-[#232730] hover:border-[#C8F135] px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-medium text-[#F2F4F0] hover:text-[#C8F135] transition-colors cursor-pointer"
              >
                <span>Download CV</span>
                <ArrowDownToLine size={13} strokeWidth={1.6} />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-drawer"
              className="lg:hidden text-[12px] uppercase tracking-[0.12em] font-medium text-[#F2F4F0] py-2 px-1 cursor-pointer"
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>

            {/* CV Placeholder Toast */}
            <AnimatePresence>
              {cvNoticeOpen && (
                <Motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2 }}
                  role="status"
                  className="absolute right-0 top-12 w-72 bg-[#121418] text-[#F2F4F0] p-3.5 text-[12px] leading-[1.5] z-50 border border-[#232730]"
                >
                  CV file not attached yet. Add your PDF to{' '}
                  <code className="text-[#C8F135]">/public</code> and set{' '}
                  <code className="text-[#3B82F6]">cvUrl</code> in{' '}
                  <code>src/data/profile.js</code>.
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
        {/* Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-transparent overflow-hidden"
        >
          <div
            ref={scrollLineRef}
            className="h-full w-full origin-left will-change-transform bg-gradient-to-r from-[#3B82F6] to-[#C8F135]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-[#0A0B0D] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile menu">
              <ul className="border-t border-[#232730]">
                {NAV_ITEMS.map((item, idx) => (
                  <Motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.05 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-[#232730]"
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="flex items-baseline justify-between py-4 text-[#F2F4F0] hover:text-[#C8F135] transition-colors"
                    >
                      <span className="text-[26px] tracking-[-0.03em] font-normal">
                        {item.label}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#3B82F6]">
                        0{idx + 1}
                      </span>
                    </a>
                  </Motion.li>
                ))}
              </ul>
            </nav>

            <div className="space-y-5 border-t border-[#232730] pt-6 mt-8">
              {PROFILE.cvUrl ? (
                <a
                  href={PROFILE.cvUrl}
                  download
                  className="inline-flex items-center gap-2 border border-[#C8F135] px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#C8F135]"
                >
                  <span>Download CV</span>
                  <ArrowDownToLine size={13} strokeWidth={1.6} />
                </a>
              ) : (
                <p className="text-[12px] text-[#8E95A2]">
                  CV Download — Add PDF path in <code>src/data/profile.js</code>
                </p>
              )}

              <div className="flex flex-wrap justify-between gap-4 text-[13px] text-[#8E95A2]">
                <span>{PROFILE.location}</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#F2F4F0] underline underline-offset-4 decoration-[#3B82F6]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
