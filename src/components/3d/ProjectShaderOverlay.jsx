import { View } from '@react-three/drei';
import ImageDisplacementPlane from './ImageDisplacementPlane';

export default function ProjectShaderOverlay({
  imageSrc,
  hoveredRef,
  localPointerRef,
  scrollRef,
  onReady,
}) {
  return (
    <View className="absolute inset-0 pointer-events-none">
      <ImageDisplacementPlane
        imageSrc={imageSrc}
        hoveredRef={hoveredRef}
        localPointerRef={localPointerRef}
        scrollRef={scrollRef}
        onReady={onReady}
      />
    </View>
  );
}
