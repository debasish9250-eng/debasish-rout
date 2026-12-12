import { View } from '@react-three/drei';
import NetworkParticles from './NetworkParticles';

export default function ResearchWebGLStage({
  pointerRef,
  scrollRef,
  quality,
  pulseRef,
}) {
  return (
    <View className="absolute inset-0 pointer-events-none">
      <NetworkParticles
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        nodeCount={quality.tier === 'low' ? 26 : 46}
        pulseRef={pulseRef}
      />
    </View>
  );
}
