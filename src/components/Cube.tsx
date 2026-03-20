import { useRef, type PropsWithChildren } from 'react';
import type { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

import { useStore } from '../hooks/useStore';
import { selectInputX } from '../selectors/input';

export function Cube({ children }: PropsWithChildren) {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;

    const x = selectInputX(useStore.getState());

    meshRef.current.rotation.y = x * Math.PI;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshBasicMaterial color={0x44aaff} wireframe />
      {children}
    </mesh>
  );
}
