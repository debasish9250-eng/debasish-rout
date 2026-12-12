import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BoltPulseSVG,
  NeuralNetSVG,
  NutritionRingSVG,
  OpticalReticleSVG,
} from './PlayfulSVGs';

const ProjectShaderOverlay = lazy(() =>
  import('./3d/ProjectShaderOverlay')
);

const PROJECT_ICONS = {
  caloribuddy: NutritionRingSVG,
  'autonomous-network-rl': NeuralNetSVG,
  'smart-attendance-system': OpticalReticleSVG,
};

export default function ProjectCard({
  project,
  onSelectProject,
  webglEnabled,
  scrollRef,
}) {
  const hoveredRef = useRef(false);
  const localPointerRef = useRef({ x: 0.5, y: 0.5 });
  const frameTiltRef = useRef(null);
  const tiltQuickRef = useRef(null);
  const [shaderReady, setShaderReady] = useState(false);

  const useWebGLShader = Boolean(webglEnabled && project.shaderEffect);

  useEffect(() => {
    const el = frameTiltRef.current;
    if (!el) return undefined;

    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return undefined;

    tiltQuickRef.current = {
      rx: gsap.quickTo(el, 'rotateX', { duration: 0.45, ease: 'power3.out' }),
      ry: gsap.quickTo(el, 'rotateY', { duration: 0.45, ease: 'power3.out' }),
    };

    return () => {
      gsap.set(el, { clearProps: 'transform' });
      tiltQuickRef.current = null;
    };
  }, []);

  const handleReady = useCallback(() => {
    setShaderReady(true);
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (useWebGLShader) {
      localPointerRef.current.x = nx;
      localPointerRef.current.y = 1 - ny;
    }

    if (tiltQuickRef.current) {
      tiltQuickRef.current.rx((0.5 - ny) * 3.4);
      tiltQuickRef.current.ry((nx - 0.5) * 3.4);
    }
  };

  const handlePointerEnter = () => {
    hoveredRef.current = true;
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
    if (tiltQuickRef.current) {
      tiltQuickRef.current.rx(0);
      tiltQuickRef.current.ry(0);
    }
  };

  const isFeatureLeft = project.layout === 'feature-left';
  const ProjectIcon = PROJECT_ICONS[project.id] || BoltPulseSVG;

  const renderMediaFrame = () => (
    <div style={{ perspective: 950 }}>
      <div ref={frameTiltRef} className="will-change-transform">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          onPointerMove={handlePointerMove}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          data-cursor="view"
          aria-label={`Inspect ${project.name} details`}
          className="group relative block w-full text-left cursor-pointer border border-[#232730] hover:border-[#3B82F6]/70 transition-colors duration-300"
        >
          {/* Playful corner calibration ticks on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#C8F135] opacity-0 group-hover:opacity-100 -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 z-[3]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#C8F135] opacity-0 group-hover:opacity-100 translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 z-[3]"
          />

          <div
            data-image-reveal
            className={`relative overflow-hidden ${
              useWebGLShader && shaderReady ? 'bg-transparent' : 'bg-[#121418]'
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
      </div>

      {project.visualTag && (
        <p className="pt-2.5 text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
          {project.visualTag}
        </p>
      )}
    </div>
  );

  if (isFeatureLeft) {
    return (
      <article
        data-project-card
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch border-t border-[#232730] pt-10 md:pt-14"
      >
        <div className="lg:col-span-8">{renderMediaFrame()}</div>

        <div className="lg:col-span-4 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] pb-5 border-b border-[#232730]">
            <span className="inline-flex items-center gap-2">
              <ProjectIcon className="w-4 h-4 shrink-0" />
              <span className="text-[#C8F135]">{project.index}</span> / {project.category}
            </span>
            <span className="tabular-nums text-[#3B82F6]">{project.year}</span>
          </div>

          <div className="py-6 lg:py-8 space-y-4">
            <h3 className="text-[clamp(1.6rem,2.3vw,2.15rem)] leading-[1.12] tracking-[-0.025em] font-normal text-[#F2F4F0]">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left hover:text-[#C8F135] transition-colors duration-300 cursor-pointer"
              >
                {project.name}
              </button>
            </h3>

            <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#8E95A2]">
              {project.description}
            </p>
          </div>

          <div className="space-y-5 pt-4 border-t border-[#232730]">
            <p className="text-[12px] tracking-[0.01em] text-[#8E95A2]">
              {project.technologies.join(' · ')}
            </p>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                data-magnetic
                onClick={() => onSelectProject(project)}
                className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] font-medium text-[#C8F135] hover:text-[#F2F4F0] transition-colors cursor-pointer py-1"
              >
                <span className="link-underline">Architecture &amp; details</span>
                <ArrowRight
                  size={13}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Visit ${project.name}`}
                  className="group inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.12em] text-[#8E95A2] hover:text-[#3B82F6] transition-colors"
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
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#8E95A2] pb-3 border-b border-[#232730]">
          <span className="inline-flex items-center gap-2">
            <ProjectIcon className="w-4 h-4 shrink-0" />
            <span className="text-[#C8F135]">{project.index}</span> / {project.category}
          </span>
          <span className="tabular-nums text-[#3B82F6]">{project.year}</span>
        </div>

        <div className="space-y-2">
          <h3 className="text-[clamp(1.4rem,1.9vw,1.85rem)] leading-[1.14] tracking-[-0.025em] font-normal text-[#F2F4F0]">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="text-left hover:text-[#C8F135] transition-colors duration-300 cursor-pointer"
            >
              {project.name}
            </button>
          </h3>

          {project.publication && (
            <p className="text-[12px] text-[#3B82F6] tracking-[-0.01em]">
              {project.publication} · {project.presentation}
            </p>
          )}
        </div>

        <p className="text-[14px] leading-[1.65] text-[#8E95A2] max-w-lg">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-[12px] text-[#8E95A2]">
            {project.technologies.join(' · ')}
          </p>
          <button
            type="button"
            data-magnetic
            onClick={() => onSelectProject(project)}
            className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#C8F135] hover:text-[#F2F4F0] transition-colors cursor-pointer py-1"
          >
            <span className="link-underline">View details</span>
            <ArrowRight
              size={12}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
