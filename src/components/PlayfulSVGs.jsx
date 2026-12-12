import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'motion/react';

/**
 * Playful 4-point geometric spark SVG that spins & pops on hover.
 */
export function OrbitStarSVG({ className = 'w-4 h-4', color = '#C8F135' }) {
  return (
    <Motion.svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      whileHover={{ rotate: 90, scale: 1.25 }}
      transition={{ type: 'spring', stiffness: 360, damping: 16 }}
      className={className}
    >
      <path
        d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2" fill={color} />
    </Motion.svg>
  );
}

/**
 * Hand-drawn animated SVG underline loop for key editorial words.
 */
export function PlayfulLoopUnderline({ color = '#C8F135' }) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="w-full h-3.5 mt-1 overflow-visible pointer-events-none"
    >
      <Motion.path
        d="M3 12C54 4 128 3 217 10"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <Motion.path
        d="M14 16C76 11 142 10 202 15"
        stroke="#3B82F6"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Interactive minimal AI bot SVG whose pupils follow the pointer on desktop
 * and winks playfully when clicked.
 */
export function InteractiveBotBadgeSVG() {
  const svgRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const [wink, setWink] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return undefined;

    const onMove = (e) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(2.1, Math.hypot(e.clientX - cx, e.clientY - cy) / 90);
      const ox = Math.cos(angle) * dist;
      const oy = Math.sin(angle) * dist;

      leftPupilRef.current?.setAttribute('transform', `translate(${ox}, ${oy})`);
      rightPupilRef.current?.setAttribute('transform', `translate(${ox}, ${oy})`);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const triggerWink = () => {
    setWink(true);
    window.setTimeout(() => setWink(false), 360);
  };

  return (
    <Motion.button
      type="button"
      onClick={triggerWink}
      whileHover={{ scale: 1.12, rotate: -4 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      aria-label="Interactive AI bot icon — click to wink"
      className="inline-flex items-center justify-center cursor-pointer"
    >
      <svg
        ref={svgRef}
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        className="shrink-0"
      >
        <line x1="18" y1="3" x2="18" y2="8" stroke="#3B82F6" strokeWidth="1.6" />
        <circle cx="18" cy="3" r="2" fill="#C8F135" />

        <rect
          x="6"
          y="8"
          width="24"
          height="20"
          rx="5"
          fill="#121418"
          stroke="#232730"
          strokeWidth="1.6"
        />

        <circle cx="13.5" cy="17" r="3" fill="#0A0B0D" stroke="#3B82F6" strokeWidth="1.2" />
        <circle ref={leftPupilRef} cx="13.5" cy="17" r="1.35" fill="#C8F135" />

        {wink ? (
          <path
            d="M19.8 17C21 15.8 23.2 15.8 24.4 17"
            stroke="#C8F135"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : (
          <>
            <circle cx="22.5" cy="17" r="3" fill="#0A0B0D" stroke="#3B82F6" strokeWidth="1.2" />
            <circle ref={rightPupilRef} cx="22.5" cy="17" r="1.35" fill="#C8F135" />
          </>
        )}

        <path
          d="M14 22.5C15.5 24.2 20.5 24.2 22 22.5"
          stroke="#C8F135"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </Motion.button>
  );
}

/**
 * Animated sine-wave signal SVG divider.
 */
export function SignalWaveSVG({ className = 'w-20 h-4' }) {
  return (
    <svg viewBox="0 0 96 18" fill="none" aria-hidden="true" className={className}>
      <Motion.path
        d="M2 9C10 2 18 2 26 9C34 16 42 16 50 9C58 2 66 2 74 9C82 16 90 16 94 9"
        stroke="#3B82F6"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="94" cy="9" r="2.2" fill="#C8F135" />
    </svg>
  );
}

/* ---------------- Domain Geometric SVG Icons ---------------- */

export function NeuralNetSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <line x1="6" y1="6" x2="18" y2="12" stroke="#3B82F6" strokeWidth="1.4" />
      <line x1="6" y1="18" x2="18" y2="12" stroke="#3B82F6" strokeWidth="1.4" />
      <line x1="6" y1="6" x2="6" y2="18" stroke="#8E95A2" strokeWidth="1.2" />
      <circle cx="6" cy="6" r="2.3" fill="#0A0B0D" stroke="#F2F4F0" strokeWidth="1.4" />
      <circle cx="6" cy="18" r="2.3" fill="#0A0B0D" stroke="#3B82F6" strokeWidth="1.4" />
      <circle cx="18" cy="12" r="2.7" fill="#C8F135" />
    </svg>
  );
}

export function SparkPrismSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <polygon
        points="12,3 20,12 12,21 4,12"
        stroke="#C8F135"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.5" fill="#3B82F6" />
    </svg>
  );
}

export function StackLayersSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 4L20 8.5L12 13L4 8.5L12 4Z"
        stroke="#C8F135"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M4 12.5L12 17L20 12.5"
        stroke="#3B82F6"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 16.5L12 21L20 16.5"
        stroke="#8E95A2"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OpticalReticleSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 8V4H8M16 4H20V8M20 16V20H16M8 20H4V16" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="4" stroke="#F2F4F0" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="1.6" fill="#C8F135" />
    </svg>
  );
}

export function CodeBracketsSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M8 7L3 12L8 17" stroke="#C8F135" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 7L21 12L16 17" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="13.5" y1="5" x2="10.5" y2="19" stroke="#8E95A2" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function ChartPulseSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="13" width="3.5" height="7" stroke="#8E95A2" strokeWidth="1.4" />
      <rect x="10.25" y="9" width="3.5" height="11" stroke="#3B82F6" strokeWidth="1.4" />
      <rect x="16.5" y="4" width="3.5" height="16" fill="#C8F135" />
    </svg>
  );
}

export function TerminalToolSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="#3B82F6" strokeWidth="1.4" />
      <path d="M7.5 9.5L10.5 12L7.5 14.5" stroke="#C8F135" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12.5" y1="14.5" x2="16.5" y2="14.5" stroke="#F2F4F0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function NutritionRingSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="#232730" strokeWidth="2.2" />
      <path d="M12 3.5A8.5 8.5 0 0 1 20.5 12" stroke="#C8F135" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20.5 12A8.5 8.5 0 0 1 8 19.5" stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.2" fill="#F2F4F0" />
    </svg>
  );
}

export function DegreeCapSVG({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 4L22 9L12 14L2 9L12 4Z" stroke="#C8F135" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M6 11.5V16.5C6 18 8.7 19.5 12 19.5C15.3 19.5 18 18 18 16.5V11.5" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="20" y1="10" x2="20" y2="16" stroke="#C8F135" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function AwardSealSVG({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="9.5" r="5.5" stroke="#C8F135" strokeWidth="1.5" />
      <circle cx="12" cy="9.5" r="2" fill="#3B82F6" />
      <path d="M9 14.5L7.5 21L12 18.5L16.5 21L15 14.5" stroke="#3B82F6" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function BoltPulseSVG({ className = 'w-3.5 h-3.5', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
        stroke={color}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WaveSignalBadgeSVG({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="2.4" fill="#C8F135" />
      <path d="M7.5 7.5A6.4 6.4 0 0 0 7.5 16.5M16.5 7.5A6.4 6.4 0 0 1 16.5 16.5" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4.5 4.5A10.6 10.6 0 0 0 4.5 19.5M19.5 4.5A10.6 10.6 0 0 1 19.5 19.5" stroke="#C8F135" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
