import { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TickerStrip from './components/TickerStrip';
import SelectedWork from './components/SelectedWork';
import Skills from './components/Skills';
import Research from './components/Research';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import { useLenisScroll } from './hooks/useLenisScroll';
import { usePortfolioAnimations } from './hooks/usePortfolioAnimations';
import { usePointer } from './hooks/usePointer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollProgress } from './hooks/useScrollProgress';
import { getQualityTier, isWebGLAvailable } from './utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const Scene = lazy(() => import('./components/3d/Scene'));

export function App() {
  const rootRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const webglSupported = useMemo(() => isWebGLAvailable(), []);
  const quality = useMemo(() => getQualityTier(), []);
  const webglEnabled = webglSupported && !reducedMotion;

  // Run preloader once per full page load unless reduced motion is preferred
  const [showPreloader, setShowPreloader] = useState(() => !reducedMotion);
  const [heroRevealReady, setHeroRevealReady] = useState(() => reducedMotion);
  const [webglReady, setWebglReady] = useState(() => !webglEnabled);

  const pointerRef = usePointer(!webglEnabled);
  const scrollRef = useScrollProgress();
  const { lenisRef, scrollToTarget } = useLenisScroll(
    showPreloader && !reducedMotion
  );

  usePortfolioAnimations(rootRef, heroRevealReady || reducedMotion);

  const handleWebGLReady = useCallback(() => {
    setWebglReady(true);
  }, []);

  const handlePreloaderRevealStart = useCallback(() => {
    setHeroRevealReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
    ScrollTrigger.refresh();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0A0B0D] text-[#F2F4F0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#C8F135] focus:text-[#0A0B0D] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Editorial Opening Preloader */}
      {showPreloader && !reducedMotion && (
        <Preloader
          webglEnabled={webglEnabled}
          webglReady={webglReady}
          onRevealStart={handlePreloaderRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}

      {/* Shared WebGL Canvas (Grain overlay + scissored 3D / shader views) */}
      <Suspense fallback={null}>
        <Scene
          enabled={webglEnabled}
          quality={quality}
          scrollRef={scrollRef}
          onReady={handleWebGLReady}
        />
      </Suspense>

      {/* Editorial pointer cursor (desktop fine-pointer only) */}
      <CustomCursor disabled={reducedMotion || showPreloader} />

      <Navbar onNavigate={scrollToTarget} lenisRef={lenisRef} />

      <main id="main-content" className="relative z-[2]">
        <Hero
          onExploreWork={scrollToTarget}
          webglEnabled={webglEnabled}
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          quality={quality}
        />
        <TickerStrip />
        <SelectedWork
          lenisRef={lenisRef}
          webglEnabled={webglEnabled}
          scrollRef={scrollRef}
        />
        <Skills />
        <Research
          webglEnabled={webglEnabled}
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          quality={quality}
        />
        <Experience />
        <Credentials />
        <About />
        <Contact />
      </main>

      <div className="relative z-[2]">
        <Footer onBackToTop={scrollToTarget} />
      </div>
    </div>
  );
}

export default App;
