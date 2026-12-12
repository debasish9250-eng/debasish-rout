import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import ShaderBackground from './ShaderBackground';

/**
 * Single shared WebGL Canvas mounted once at the application root.
 * Renders the subtle global procedural film-grain overlay and portals
 * scissored 3D / shader scenes from Hero and SelectedWork via <View.Port />.
 */
export default function Scene({ enabled, quality, scrollRef, onReady }) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
    >
      <Canvas
        dpr={quality.dpr}
        camera={{ position: [0, 0, 4.85], fov: 38, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={() => {
          onReady?.();
        }}
        style={{ pointerEvents: 'none' }}
      >
        <ShaderBackground scrollRef={scrollRef} />
        <View.Port />
      </Canvas>
    </div>
  );
}
