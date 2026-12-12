/**
 * Checks whether WebGL (2 or 1) is supported without leaking contexts.
 */
export function isWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    if (!gl) return false;
    const loseExt = gl.getExtension('WEBGL_lose_context');
    loseExt?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Determines rendering quality tier based on device hardware and viewport.
 */
export function getQualityTier() {
  if (typeof window === 'undefined') {
    return { tier: 'low', dpr: 1, isTouch: false, particleCount: 70, subdivisions: 24 };
  }

  const isTouch =
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0;
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;

  if (width < 768 || cores <= 2 || memory <= 2) {
    return {
      tier: 'low',
      dpr: [1, 1.25],
      isTouch,
      particleCount: 80,
      subdivisions: 28,
    };
  }

  if (width < 1100 || isTouch) {
    return {
      tier: 'medium',
      dpr: [1, 1.5],
      isTouch,
      particleCount: 150,
      subdivisions: 42,
    };
  }

  return {
    tier: 'high',
    dpr: [1, 1.75],
    isTouch,
    particleCount: 240,
    subdivisions: 56,
  };
}
