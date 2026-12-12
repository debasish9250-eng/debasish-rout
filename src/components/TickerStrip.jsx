import { PROFILE } from '../data/profile';
import {
  NeuralNetSVG,
  OpticalReticleSVG,
  OrbitStarSVG,
  SparkPrismSVG,
  StackLayersSVG,
} from './PlayfulSVGs';

const TICKER_ITEMS = [
  { Icon: NeuralNetSVG, label: 'AI & MACHINE LEARNING' },
  { Icon: SparkPrismSVG, label: 'GENERATIVE AI & RAG' },
  { Icon: NeuralNetSVG, label: 'REINFORCEMENT LEARNING' },
  { Icon: StackLayersSVG, label: 'FULL-STACK SYSTEMS' },
  { Icon: OpticalReticleSVG, label: 'COMPUTER VISION' },
  { Icon: OrbitStarSVG, label: 'SPRINGER 2025 RESEARCH' },
  { Icon: StackLayersSVG, label: PROFILE.location.toUpperCase() },
];

export default function TickerStrip() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Specializations ticker"
      className="border-y border-[#232730] bg-[#121418]/70 overflow-hidden py-3.5 select-none group"
    >
      <div className="ticker-track flex items-center gap-8 whitespace-nowrap w-max">
        {repeated.map((item, idx) => {
          const ItemIcon = item.Icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-8"
            >
              <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#8E95A2] group-hover:text-[#F2F4F0] transition-colors duration-300">
                <ItemIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </span>
              <OrbitStarSVG
                className="w-3.5 h-3.5"
                color={idx % 2 === 0 ? '#C8F135' : '#3B82F6'}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
