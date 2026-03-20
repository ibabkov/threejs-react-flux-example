import { useRef } from 'react';
import type { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

import { useStore } from '../hooks/useStore';
import { selectInputY } from '../selectors/input';

export function Torus() {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;

    const y = selectInputY(useStore.getState());

    meshRef.current.rotation.x = y * Math.PI;
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[0.3, 0.08, 128, 16]} />
      <meshStandardMaterial color={0x4e8ab3} metalness={1} roughness={0.1} />
    </mesh>
  );
}
