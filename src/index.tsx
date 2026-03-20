import { useCallback, type PointerEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { createRoot } from 'react-dom/client';

import { setInputAction } from './actions/input';
import { Scene } from './components/Scene';
import { useBenchmark } from './hooks/useBenchmark';
import './styles.css';

function App() {
  const handleFrameUpdate = useBenchmark();
  const handlePointer = useCallback((e: PointerEvent) => {
    if (!e.nativeEvent.isPrimary) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

    setInputAction(x, y);
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 70, near: 0.1, far: 10 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance'
        }}
        dpr={Math.min(window.devicePixelRatio, 2)}
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
      >
        <Scene onFrameUpdate={handleFrameUpdate}/>
      </Canvas>
    </div>
  );
}

createRoot(document.getElementById('app')!).render(<App />);
