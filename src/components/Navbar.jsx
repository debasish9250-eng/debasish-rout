import { useEffect, useState } from 'react';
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

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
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
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 bg-[#F4F2ED] ${
          scrolled ? 'border-b border-[#DAD8D1]' : 'border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="editorial-container h-16 md:h-[72px] flex items-center justify-between gap-4"
        >
          {/* Left: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="text-[13px] sm:text-[14px] font-medium tracking-[0.06em] uppercase text-[#191919] shrink-0"
          >
            {PROFILE.brandMark}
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
                        ? 'text-[#191919] font-medium'
                        : 'text-[#77756F] hover:text-[#191919]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-[#C65D42]"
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
                className="hidden xl:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#77756F] hover:text-[#191919] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#C65D42] availability-dot"
                />
                <span>{PROFILE.availability.label}</span>
              </a>
            )}

            {PROFILE.cvUrl ? (
              <a
                href={PROFILE.cvUrl}
                download
                data-magnetic
                className="hidden sm:inline-flex items-center gap-2 border border-[#DAD8D1] hover:border-[#191919] px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-medium text-[#191919] transition-colors"
              >
                <span>Download CV</span>
                <ArrowDownToLine size={13} strokeWidth={1.6} />
              </a>
            ) : (
              <button
                type="button"
                data-magnetic
                onClick={handleCvPlaceholderClick}
                className="hidden sm:inline-flex items-center gap-2 border border-[#DAD8D1] hover:border-[#191919] px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-medium text-[#191919] transition-colors cursor-pointer"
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
              className="lg:hidden text-[12px] uppercase tracking-[0.12em] font-medium text-[#191919] py-2 px-1 cursor-pointer"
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
                  className="absolute right-0 top-12 w-72 bg-[#191919] text-[#F4F2ED] p-3.5 text-[12px] leading-[1.5] z-50 border border-[#191919]"
                >
                  CV file not attached yet. Add your PDF to{' '}
                  <code className="text-[#C65D42]">/public</code> and set{' '}
                  <code className="text-[#C65D42]">cvUrl</code> in{' '}
                  <code>src/data/profile.js</code>.
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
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
            className="fixed inset-0 z-30 bg-[#F4F2ED] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile menu">
              <ul className="border-t border-[#DAD8D1]">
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
                    className="border-b border-[#DAD8D1]"
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="flex items-baseline justify-between py-4 text-[#191919]"
                    >
                      <span className="text-[26px] tracking-[-0.03em] font-normal">
                        {item.label}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
                        0{idx + 1}
                      </span>
                    </a>
                  </Motion.li>
                ))}
              </ul>
            </nav>

            <div className="space-y-5 border-t border-[#DAD8D1] pt-6 mt-8">
              {PROFILE.cvUrl ? (
                <a
                  href={PROFILE.cvUrl}
                  download
                  className="inline-flex items-center gap-2 border border-[#191919] px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#191919]"
                >
                  <span>Download CV</span>
                  <ArrowDownToLine size={13} strokeWidth={1.6} />
                </a>
              ) : (
                <p className="text-[12px] text-[#77756F]">
                  CV Download — Add PDF path in <code>src/data/profile.js</code>
                </p>
              )}

              <div className="flex flex-wrap justify-between gap-4 text-[13px] text-[#77756F]">
                <span>{PROFILE.location}</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#191919] underline underline-offset-4 decoration-[#DAD8D1]"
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
