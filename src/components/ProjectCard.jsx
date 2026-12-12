import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const ProjectShaderOverlay = lazy(() =>
  import('./3d/ProjectShaderOverlay')
);

export default function ProjectCard({
  project,
  onSelectProject,
  webglEnabled,
  scrollRef,
}) {
  const hoveredRef = useRef(false);
  const localPointerRef = useRef({ x: 0.5, y: 0.5 });
  const [shaderReady, setShaderReady] = useState(false);

  const useWebGLShader = Boolean(webglEnabled && project.shaderEffect);

  const handleReady = useCallback(() => {
    setShaderReady(true);
  }, []);

  const handlePointerMove = (e) => {
    if (!useWebGLShader) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    localPointerRef.current.x = (e.clientX - rect.left) / rect.width;
    localPointerRef.current.y = 1 - (e.clientY - rect.top) / rect.height;
  };

  const handlePointerEnter = () => {
    hoveredRef.current = true;
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
  };

  const isFeatureLeft = project.layout === 'feature-left';

  const renderMediaFrame = () => (
    <div>
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        data-cursor="view"
        aria-label={`Inspect ${project.name} details`}
        className="group block w-full text-left cursor-pointer border border-[#DAD8D1]"
      >
        <div
          data-image-reveal
          className={`relative overflow-hidden ${
            useWebGLShader && shaderReady ? 'bg-transparent' : 'bg-[#ECE9E2]'
          } ${project.aspectClass}`}
        >
          <div
            data-parallax-img
            className={`w-full h-full scale-[1.08] transition-opacity duration-300 ${
              useWebGLShader && shaderReady ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>

          {useWebGLShader && (
            <Suspense fallback={null}>
              <ProjectShaderOverlay
                imageSrc={project.image}
                hoveredRef={hoveredRef}
                localPointerRef={localPointerRef}
                scrollRef={scrollRef}
                onReady={handleReady}
              />
            </Suspense>
          )}
        </div>
      </button>

      {project.visualTag && (
        <p className="pt-2.5 text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
          {project.visualTag}
        </p>
      )}
    </div>
  );

  if (isFeatureLeft) {
    return (
      <article
        data-project-card
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch border-t border-[#DAD8D1] pt-10 md:pt-14"
      >
        <div className="lg:col-span-8">{renderMediaFrame()}</div>

        <div className="lg:col-span-4 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#77756F] pb-5 border-b border-[#DAD8D1]">
            <span>
              {project.index} / {project.category}
            </span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <div className="py-6 lg:py-8 space-y-4">
            <h3 className="text-[clamp(1.6rem,2.3vw,2.15rem)] leading-[1.12] tracking-[-0.025em] font-normal text-[#191919]">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left hover:text-[#C65D42] transition-colors duration-300 cursor-pointer"
              >
                {project.name}
              </button>
            </h3>

            <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#77756F]">
              {project.description}
            </p>
          </div>

          <div className="space-y-5 pt-4 border-t border-[#DAD8D1]">
            <p className="text-[12px] tracking-[0.01em] text-[#77756F]">
              {project.technologies.join(' · ')}
            </p>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                data-magnetic
                onClick={() => onSelectProject(project)}
                className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] font-medium text-[#191919] hover:text-[#C65D42] transition-colors cursor-pointer py-1"
              >
                <span className="link-underline">Architecture &amp; details</span>
                <ArrowRight
                  size={13}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Visit ${project.name}`}
                  className="group inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.12em] text-[#77756F] hover:text-[#191919] transition-colors"
                >
                  <span>Live</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article data-project-card className="flex flex-col">
      {renderMediaFrame()}

      <div className="pt-5 space-y-4">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#77756F] pb-3 border-b border-[#DAD8D1]">
          <span>
            {project.index} / {project.category}
          </span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <div className="space-y-2">
          <h3 className="text-[clamp(1.4rem,1.9vw,1.85rem)] leading-[1.14] tracking-[-0.025em] font-normal text-[#191919]">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="text-left hover:text-[#C65D42] transition-colors duration-300 cursor-pointer"
            >
              {project.name}
            </button>
          </h3>

          {project.publication && (
            <p className="text-[12px] text-[#C65D42] tracking-[-0.01em]">
              {project.publication} · {project.presentation}
            </p>
          )}
        </div>

        <p className="text-[14px] leading-[1.65] text-[#77756F] max-w-lg">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-[12px] text-[#77756F]">
            {project.technologies.join(' · ')}
          </p>
          <button
            type="button"
            data-magnetic
            onClick={() => onSelectProject(project)}
            className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#191919] hover:text-[#C65D42] transition-colors cursor-pointer py-1"
          >
            <span className="link-underline">View details</span>
            <ArrowRight
              size={12}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
