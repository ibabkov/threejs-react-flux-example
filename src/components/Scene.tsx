import { useEffect } from 'react';
import { useFrame } from '@react-three/fiber';

import { Environment } from './Environment';
import { Lights } from './Lights';
import { Cube } from './Cube';
import { Torus } from './Torus';
import { useStore } from '../hooks/useStore';
import { selectStatusLoaded, selectStatusFailed } from '../selectors/status';

export type SceneProps = {
  onFrameUpdate?: () => void;
};

export function Scene({ onFrameUpdate } : SceneProps) {
  const loaded = useStore(selectStatusLoaded);
  const failed = useStore(selectStatusFailed);

  useEffect(() => {
    if (!failed) return;

    alert('ERROR!\n\nFailed to load environment map!\nTry again later.');
  }, [failed]);

  useFrame(() => { onFrameUpdate?.(); })

  if (failed) return null;

  return (
    <>
      <Environment />
      <Lights />
      {loaded &&
        <group>
          <Cube>
            <Torus />
          </Cube>
        </group>
      }
    </>
  );
}
