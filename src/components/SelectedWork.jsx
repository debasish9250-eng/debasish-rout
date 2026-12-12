import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function SelectedWork({ lenisRef, webglEnabled, scrollRef }) {
  const [activeProject, setActiveProject] = useState(null);

  const featureTop = PROJECTS.find((p) => p.layout === 'feature-left');
  const splitLeft = PROJECTS.find((p) => p.layout === 'split-left');
  const splitRight = PROJECTS.find((p) => p.layout === 'split-right-staggered');

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (activeProject) {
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
  }, [activeProject, lenisRef]);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[#DAD8D1] py-24 md:py-36"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <div
          data-scroll-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 md:mb-20"
        >
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-3">
              02 / Selected Projects
            </p>
            <h2
              id="work-heading"
              className="text-[clamp(2.1rem,4vw,3.65rem)] leading-[1.03] tracking-[-0.03em] font-normal text-[#191919]"
            >
              Applied AI systems &amp;{' '}
              <span className="font-serif-editorial italic font-normal text-[#C65D42]">
                software builds
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-[15px] leading-[1.65] text-[#77756F]">
              Three core engineering and research projects spanning Retrieval-Augmented Generation, Reinforcement Learning, and Computer Vision.
            </p>
          </div>
        </div>

        {/* Staggered Asymmetric Showcase */}
        <div className="space-y-20 md:space-y-28">
          {featureTop && (
            <ProjectCard
              project={featureTop}
              onSelectProject={setActiveProject}
              webglEnabled={webglEnabled}
              scrollRef={scrollRef}
            />
          )}

          {(splitLeft || splitRight) && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start border-t border-[#DAD8D1] pt-12 md:pt-16">
              {splitLeft && (
                <div className="lg:col-span-7">
                  <ProjectCard
                    project={splitLeft}
                    onSelectProject={setActiveProject}
                    webglEnabled={webglEnabled}
                    scrollRef={scrollRef}
                  />
                </div>
              )}

              {splitRight && (
                <div className="lg:col-span-5 lg:mt-20">
                  <ProjectCard
                    project={splitRight}
                    onSelectProject={setActiveProject}
                    webglEnabled={webglEnabled}
                    scrollRef={scrollRef}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Editorial Project Dossier Drawer */}
      <AnimatePresence>
        {activeProject && (
          <Motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#191919]/35"
            onClick={() => setActiveProject(null)}
          >
            <Motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl h-full bg-[#F4F2ED] border-l border-[#DAD8D1] overflow-y-auto p-6 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#DAD8D1]">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
                    Project {activeProject.index} — {activeProject.year}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close project details"
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#191919] hover:text-[#C65D42] transition-colors cursor-pointer py-1 px-2"
                  >
                    <span>Close</span>
                    <X size={15} strokeWidth={1.6} />
                  </button>
                </div>

                <div className="mt-8 overflow-hidden bg-[#ECE9E2] aspect-[16/10] border border-[#DAD8D1]">
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                {activeProject.visualTag && (
                  <p className="pt-2 text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                    {activeProject.visualTag}
                  </p>
                )}

                <div className="mt-7 space-y-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-2">
                      {activeProject.category}
                    </p>
                    <h3
                      id="case-drawer-title"
                      className="text-[28px] leading-[1.12] tracking-[-0.03em] font-normal text-[#191919]"
                    >
                      {activeProject.fullTitle || activeProject.name}
                    </h3>
                  </div>

                  <p className="text-[15px] leading-[1.68] text-[#191919]/85">
                    {activeProject.description}
                  </p>

                  {activeProject.publication && (
                    <div className="border-t border-[#DAD8D1] pt-5 space-y-1.5">
                      <h4 className="text-[11px] uppercase tracking-[0.14em] text-[#77756F]">
                        Publication &amp; Presentation
                      </h4>
                      <p className="text-[14px] text-[#191919]">
                        {activeProject.publication}
                      </p>
                      <p className="text-[13px] text-[#77756F]">
                        Presented at {activeProject.presentation}
                      </p>
                    </div>
                  )}

                  <div className="border-t border-[#DAD8D1] pt-5">
                    <h4 className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-3">
                      Key Contributions
                    </h4>
                    <ul className="space-y-2 text-[14px] leading-[1.6] text-[#77756F]">
                      {activeProject.contributions.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1 h-1 rounded-full bg-[#C65D42] mt-2 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#DAD8D1] pt-5">
                    <h4 className="text-[11px] uppercase tracking-[0.14em] text-[#77756F] mb-2">
                      Technologies
                    </h4>
                    <p className="text-[13px] text-[#191919]">
                      {activeProject.technologies.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#DAD8D1] flex flex-wrap items-center justify-between gap-4">
                {activeProject.paperUrl ? (
                  <a
                    href={activeProject.paperUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 bg-[#191919] text-[#F4F2ED] px-5 py-3 text-[12px] uppercase tracking-[0.12em] hover:bg-[#C65D42] transition-colors"
                  >
                    <span>Read paper</span>
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </a>
                ) : activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 bg-[#191919] text-[#F4F2ED] px-5 py-3 text-[12px] uppercase tracking-[0.12em] hover:bg-[#C65D42] transition-colors"
                  >
                    <span>Open project</span>
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </a>
                ) : (
                  <span className="text-[12px] text-[#77756F]">
                    Editable URL / DOI / Repository fields in{' '}
                    <code>src/data/projects.js</code>
                  </span>
                )}
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
