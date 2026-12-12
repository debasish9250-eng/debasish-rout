import { View } from '@react-three/drei';
import InteractiveObject from './InteractiveObject';
import ParticleSystem from './ParticleSystem';

export default function HeroWebGLStage({
  pointerRef,
  scrollRef,
  quality,
  isHoveredRef,
  pulseRef,
}) {
  return (
    <View className="absolute inset-0 pointer-events-none">
      <InteractiveObject
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        subdivisions={quality.subdivisions}
        isHoveredRef={isHoveredRef}
        pulseRef={pulseRef}
      />
      <ParticleSystem
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        count={quality.particleCount}
        pulseRef={pulseRef}
      />
    </View>
  );
}
