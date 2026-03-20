import { useEffect } from 'react';
import { EquirectangularReflectionMapping } from 'three';
import { useThree } from '@react-three/fiber';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader';

import {setFailedAction, setLoadedAction} from '../actions/status';

const ENV_URL = new URL('../assets/env_1k.hdr', import.meta.url);

export function Environment() {
  const { scene } = useThree();

  useEffect(() => {
    const loader = new HDRLoader();

    loader.load(
      ENV_URL.toString(),
      (texture) => {
        texture.mapping = EquirectangularReflectionMapping;
        scene.environment = texture;
        setLoadedAction(true);
      },
      undefined,
      () => {
        setFailedAction(true);
      }
    );

    return () => {
      scene.environment?.dispose();
      scene.environment = null;
    };
  }, [scene]);

  return <>
    <color attach="background" args={['#0d1117']} />
  </>;
}
